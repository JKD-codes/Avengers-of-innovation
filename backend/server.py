"""FastAPI server for EcoPulse Agent: telemetry intelligence, optimisation, and facility agent."""

from __future__ import annotations

from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
from threading import Lock
from typing import Any

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from backend.agent import (
    generate_building_ai_brief,
    is_groq_configured,
    run_facility_agent,
    tool_get_building_data,
)
from backend.data_engine import EcoPulseStore, build_anomaly_evidence, load_ecopulse_store
from backend.optimiser import run_constrained_optimisation

STORE: EcoPulseStore | None = None
STORE_LOCK = Lock()
APPROVAL_LOG: list[dict[str, Any]] = []
DIST_DIR = Path(__file__).resolve().parent.parent / "frontend" / "dist"


def get_store() -> EcoPulseStore:
    global STORE
    if STORE is None:
        with STORE_LOCK:
            if STORE is None:
                STORE = load_ecopulse_store()
    return STORE


@asynccontextmanager
async def lifespan(_app: FastAPI):
    get_store()
    yield


app = FastAPI(
    title="EcoPulse Agent API",
    description="The Intelligence Layer for Greener Buildings — Telemetry, Anomaly Detection, Constrained Optimisation & Agent API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class SimulateRequest(BaseModel):
    building_id: str = "GB_100000"
    building_type: str = "Commercial"
    floor_area_m2: float = 15000.0
    number_of_floors: int = 12
    occupancy_rate_pct: float = Field(..., ge=5.0, le=100.0)
    indoor_temp_c: float = Field(..., ge=15.0, le=36.0)
    indoor_humidity_pct: float = Field(..., ge=15.0, le=95.0)
    co2_ppm: float = Field(..., ge=300.0, le=2200.0)
    pm25_level: float = 25.0
    hvac_load_kw: float = Field(..., ge=5.0, le=1200.0)
    lighting_load_kw: float = Field(..., ge=1.0, le=600.0)
    daylight_pct: float = Field(..., ge=0.0, le=100.0)
    renewable_kw: float = Field(..., ge=0.0, le=1000.0)
    battery_pct: float = Field(..., ge=0.0, le=100.0)
    sensor_health: float = 80.0
    equipment_failure_risk: float = 0.25
    hvac_operating_pct: float = Field(100.0, ge=30.0, le=150.0)
    lighting_intensity_pct: float = Field(100.0, ge=20.0, le=150.0)


class AgentChatRequest(BaseModel):
    query: str
    building_id: str | None = None
    overrides: dict[str, Any] | None = None


class BriefRequest(BaseModel):
    building_id: str
    overrides: dict[str, Any] | None = None


class ApprovalRequest(BaseModel):
    building_id: str
    decision: str  # "approved" | "rejected"
    operator_note: str = ""
    net_grid_saved_kw: float = 0.0
    recommendations_count: int = 0


@app.get("/api/health")
def health() -> dict[str, Any]:
    s = get_store()
    return {"status": "ok", "buildings_loaded": len(s.df), "sim_rows_loaded": len(s.sim_df)}


@app.get("/api/overview")
def overview() -> dict[str, Any]:
    s = get_store()
    df = s.df
    by_type = (
        df.groupby("Building_Type", as_index=False)
        .agg(
            count=("Building_ID", "count"),
            avg_hvac_kw=("HVAC_Load_kW", "mean"),
            avg_lighting_kw=("Lighting_Load_kW", "mean"),
            avg_grid_kwh=("Grid_Energy_Consumption_kWh", "mean"),
            anomaly_rate=("Is_Anomalous", "mean"),
        )
        .round(2)
        .to_dict("records")
    )
    by_stage = (
        df.groupby("Lifecycle_Stage", as_index=False)
        .agg(
            count=("Building_ID", "count"),
            avg_lifecycle_score=("Lifecycle_Optimization_Score", "mean"),
            avg_compliance=("Sustainability_Compliance_Index", "mean"),
            avg_risk=("Combined_Risk_Score", "mean"),
        )
        .round(2)
        .to_dict("records")
    )

    top_risk = []
    for _, r in df.sort_values(["Combined_Risk_Score", "Building_ID"], ascending=[False, True]).head(12).iterrows():
        ev = build_anomaly_evidence(r)
        top_risk.append({
            "building_id": str(r["Building_ID"]),
            "building_type": str(r["Building_Type"]),
            "lifecycle_stage": str(r["Lifecycle_Stage"]),
            "hvac_load_kw": round(float(r["HVAC_Load_kW"]), 1),
            "lighting_load_kw": round(float(r["Lighting_Load_kW"]), 1),
            "occupancy_rate_pct": round(float(r["Occupancy_Rate_Percent"]), 1),
            "indoor_temp_c": round(float(r["Indoor_Temperature_C"]), 1),
            "co2_ppm": round(float(r["CO2_Concentration_ppm"]), 0),
            "risk_score": float(r["Combined_Risk_Score"]),
            "ml_anomaly_score": float(r["ML_Anomaly_Score"]),
            "primary_issue": ev[0]["type"] if ev else "Multivariate Outlier",
        })

    return {
        "portfolio_summary": {
            "total_buildings": int(len(df)),
            "anomalous_buildings": int(df["Is_Anomalous"].sum()),
            "avg_hvac_kw": round(float(df["HVAC_Load_kW"].mean()), 1),
            "avg_lighting_kw": round(float(df["Lighting_Load_kW"].mean()), 1),
            "avg_renewable_kw": round(float(df["Renewable_Energy_Output_kW"].mean()), 1),
            "avg_occupancy_pct": round(float(df["Occupancy_Rate_Percent"].mean()), 1),
            "avg_comfort_score": round(float(df["Occupant_Comfort_Score"].mean()), 1),
            "total_grid_mwh": round(float(df["Grid_Energy_Consumption_kWh"].sum() / 1000.0), 1),
        },
        "by_building_type": by_type,
        "by_lifecycle_stage": by_stage,
        "top_anomalous_buildings": top_risk,
        "dataset_audit": s.dataset_audit,
        "eda_summary": s.eda_summary,
        "approvals_count": len(APPROVAL_LOG),
        "ai_configured": is_groq_configured(),
    }


@app.get("/api/buildings")
def list_buildings(
    building_type: str = Query("All"),
    lifecycle_stage: str = Query("All"),
    anomalous_only: bool = Query(False),
    search: str = Query(""),
    sort_by: str = Query("building_id"),
    limit: int = Query(10, ge=1, le=100),
    offset: int = Query(0, ge=0),
) -> dict[str, Any]:
    s = get_store()
    sub = s.df
    if building_type != "All":
        sub = sub[sub["Building_Type"] == building_type]
    if lifecycle_stage != "All":
        sub = sub[sub["Lifecycle_Stage"] == lifecycle_stage]
    if anomalous_only:
        sub = sub[sub["Is_Anomalous"]]
    if search.strip():
        q = search.strip().upper()
        sub = sub[sub["Building_ID"].str.contains(q, na=False)]

    total_matching = int(len(sub))
    if sort_by == "risk_desc":
        sub = sub.sort_values(["Combined_Risk_Score", "Building_ID"], ascending=[False, True])
    else:
        sub = sub.sort_values("Building_ID", ascending=True)
    sub = sub.iloc[offset : offset + limit]
    rows = []
    for _, r in sub.iterrows():
        ev = build_anomaly_evidence(r)
        rows.append({
            "building_id": str(r["Building_ID"]),
            "building_type": str(r["Building_Type"]),
            "lifecycle_stage": str(r["Lifecycle_Stage"]),
            "certification": str(r["Green_Building_Certification_Level"]),
            "floors": int(r["Number_of_Floors"]),
            "floor_area_m2": round(float(r["Floor_Area_m2"]), 0),
            "occupancy_rate_pct": round(float(r["Occupancy_Rate_Percent"]), 1),
            "hvac_load_kw": round(float(r["HVAC_Load_kW"]), 1),
            "lighting_load_kw": round(float(r["Lighting_Load_kW"]), 1),
            "renewable_kw": round(float(r["Renewable_Energy_Output_kW"]), 1),
            "indoor_temp_c": round(float(r["Indoor_Temperature_C"]), 1),
            "co2_ppm": round(float(r["CO2_Concentration_ppm"]), 0),
            "sensor_health": round(float(r["Sensor_Health_Index"]), 1),
            "failure_risk": round(float(r["Equipment_Failure_Risk"]), 2),
            "risk_score": float(r["Combined_Risk_Score"]),
            "is_anomalous": bool(r["Is_Anomalous"]),
            "evidence": ev,
        })
    return {
        "total_matching": total_matching,
        "limit": limit,
        "offset": offset,
        "total_returned": len(rows),
        "buildings": rows,
    }


@app.get("/api/building/{building_id}")
def get_building_detail(building_id: str) -> dict[str, Any]:
    s = get_store()
    data = tool_get_building_data(s, building_id)
    if "error" in data:
        raise HTTPException(status_code=404, detail=data["error"])
    row = s.df[s.df["Building_ID"] == building_id].iloc[0]
    evidence = build_anomaly_evidence(row)
    optimisation = run_constrained_optimisation(data)
    return {
        "building": data,
        "anomalies": {
            "is_anomalous": bool(row["Is_Anomalous"]),
            "ml_anomaly_score": float(row["ML_Anomaly_Score"]),
            "combined_risk_score": float(row["Combined_Risk_Score"]),
            "evidence": evidence,
        },
        "optimisation": optimisation,
    }


@app.post("/api/simulate")
def simulate(req: SimulateRequest) -> dict[str, Any]:
    return run_constrained_optimisation(req.model_dump())


@app.get("/api/predictive")
def predictive() -> dict[str, Any]:
    s = get_store()
    return {
        "raw_dataset_audit": s.dataset_audit,
        "eda_summary": s.eda_summary,
        "unsupervised_ml": s.cluster_report,
        "simulated_operational_models": s.predictive_report,
    }


@app.post("/api/agent/chat")
def agent_chat(req: AgentChatRequest) -> dict[str, Any]:
    s = get_store()
    return run_facility_agent(
        s,
        query=req.query,
        building_id=req.building_id,
        overrides=req.overrides,
    )


@app.post("/api/agent/brief")
def agent_brief(req: BriefRequest) -> dict[str, Any]:
    s = get_store()
    return generate_building_ai_brief(
        s,
        building_id=req.building_id,
        overrides=req.overrides,
    )


@app.post("/api/agent/approve")
def agent_approve(req: ApprovalRequest) -> dict[str, Any]:
    entry = {
        "id": f"SIM-ACT-{len(APPROVAL_LOG) + 1:03d}",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "building_id": req.building_id,
        "decision": req.decision,
        "operator_note": req.operator_note,
        "net_grid_saved_kw": req.net_grid_saved_kw,
        "recommendations_count": req.recommendations_count,
        "execution_mode": "Simulated Execution Only (No Physical BMS Write)",
    }
    APPROVAL_LOG.insert(0, entry)
    return {"status": "recorded", "entry": entry, "history": APPROVAL_LOG[:15]}


@app.get("/api/agent/approvals")
def agent_approvals() -> dict[str, Any]:
    return {"history": APPROVAL_LOG[:15]}


if DIST_DIR.exists():
    assets_dir = DIST_DIR / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

    @app.get("/{full_path:path}")
    def serve_spa(full_path: str) -> Any:
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="API route not found")
        target = DIST_DIR / full_path
        if target.is_file():
            return FileResponse(str(target))
        return FileResponse(str(DIST_DIR / "index.html"))
