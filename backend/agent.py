"""Hybrid tool-using facility management agent powered by server-side Groq tool-calling with deterministic fallback."""

from __future__ import annotations

import json
import os
import re
from pathlib import Path
from typing import Any

import httpx
import pandas as pd
from dotenv import load_dotenv

from backend.data_engine import EcoPulseStore, build_anomaly_evidence
from backend.optimiser import assess_comfort, run_constrained_optimisation

ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=ENV_PATH)

GROQ_URL = "https://api.groq.com/openai/v1/chat/completions"

TOOL_SCHEMAS = [
    {
        "type": "function",
        "function": {
            "name": "get_building_data",
            "description": "Retrieve supplied telemetry and metadata for a specific Building_ID (e.g., GB_104967).",
            "parameters": {
                "type": "object",
                "properties": {"building_id": {"type": "string"}},
                "required": ["building_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "query_portfolio_anomalies",
            "description": "Find top highest-risk anomalous buildings across the portfolio, optionally filtered by building_type.",
            "parameters": {
                "type": "object",
                "properties": {
                    "building_type": {
                        "type": "string",
                        "enum": ["Commercial", "Institutional", "Industrial", "Mixed_Use", "Residential"],
                    },
                    "limit": {"type": "integer", "minimum": 1, "maximum": 10},
                },
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "detect_anomalies",
            "description": "Run Isolation Forest + ASHRAE fault diagnostics on a specific Building_ID.",
            "parameters": {
                "type": "object",
                "properties": {"building_id": {"type": "string"}},
                "required": ["building_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "assess_comfort",
            "description": "Evaluate ASHRAE 55 thermal comfort and ASHRAE 62.1 indoor air quality for a Building_ID.",
            "parameters": {
                "type": "object",
                "properties": {"building_id": {"type": "string"}},
                "required": ["building_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "predict_energy_demand",
            "description": "Predict expected HVAC and Grid kWh demand using the physics-informed HistGradientBoosting model.",
            "parameters": {
                "type": "object",
                "properties": {
                    "building_id": {"type": "string"},
                    "hour_of_day": {"type": "integer", "minimum": 0, "maximum": 23},
                    "outdoor_temp_c": {"type": "number"},
                },
                "required": ["building_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "run_constrained_optimisation",
            "description": "Run the 3-objective ASHRAE-constrained HVAC/lighting/battery optimiser for a Building_ID.",
            "parameters": {
                "type": "object",
                "properties": {"building_id": {"type": "string"}},
                "required": ["building_id"],
            },
        },
    },
]


def _get_groq_config() -> tuple[str | None, str, str]:
    load_dotenv(dotenv_path=ENV_PATH, override=False)
    key = os.getenv("GROQ_API_KEY")
    model = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")
    fast_model = os.getenv("GROQ_FAST_MODEL", "openai/gpt-oss-20b")
    return (key if key and key.startswith("gsk_") else None), model, fast_model


def is_groq_configured() -> bool:
    key, _, _ = _get_groq_config()
    return key is not None


def _row_to_params(row: pd.Series) -> dict[str, Any]:
    return {
        "building_id": str(row["Building_ID"]),
        "building_type": str(row["Building_Type"]),
        "lifecycle_stage": str(row["Lifecycle_Stage"]),
        "floor_area_m2": float(row["Floor_Area_m2"]),
        "number_of_floors": int(row["Number_of_Floors"]),
        "construction_age_years": int(row["Construction_Age_Years"]),
        "occupancy_count": int(row["Occupancy_Count"]),
        "occupancy_rate_pct": float(row["Occupancy_Rate_Percent"]),
        "hvac_load_kw": float(row["HVAC_Load_kW"]),
        "lighting_load_kw": float(row["Lighting_Load_kW"]),
        "daylight_pct": float(row["Daylight_Utilization_Percent"]),
        "renewable_kw": float(row["Renewable_Energy_Output_kW"]),
        "battery_pct": float(row["Battery_Storage_Level_Percent"]),
        "grid_energy_kwh": float(row["Grid_Energy_Consumption_kWh"]),
        "indoor_temp_c": float(row["Indoor_Temperature_C"]),
        "indoor_humidity_pct": float(row["Indoor_Humidity_Percent"]),
        "co2_ppm": float(row["CO2_Concentration_ppm"]),
        "pm25_level": float(row["PM2_5_Level"]),
        "sensor_health": float(row["Sensor_Health_Index"]),
        "equipment_failure_risk": float(row["Equipment_Failure_Risk"]),
        "certification": str(row["Green_Building_Certification_Level"]),
        "sustainability_class": str(row["Sustainability_Performance_Class"]),
        "combined_risk_score": float(row["Combined_Risk_Score"]),
        "is_anomalous": bool(row["Is_Anomalous"]),
    }


def tool_get_building_data(store: EcoPulseStore, building_id: str) -> dict[str, Any]:
    match = store.df[store.df["Building_ID"] == building_id]
    if match.empty:
        return {"error": f"Building_ID {building_id} not found."}
    return _row_to_params(match.iloc[0])


def tool_predict_energy_demand(
    store: EcoPulseStore, building_id: str, hour_of_day: int = 14, outdoor_temp_c: float = 32.0
) -> dict[str, Any]:
    match = store.df[store.df["Building_ID"] == building_id]
    if match.empty:
        return {"error": f"Building_ID {building_id} not found."}
    row = match.iloc[0]
    feat = pd.DataFrame([{
        "Hour_Of_Day": int(hour_of_day),
        "Is_Weekend": 0,
        "Building_Type": str(row["Building_Type"]),
        "Floor_Area_m2": float(row["Floor_Area_m2"]),
        "Construction_Age_Years": int(row["Construction_Age_Years"]),
        "Outdoor_Temperature_C": float(outdoor_temp_c),
        "Indoor_Setpoint_C": float(row["Indoor_Temperature_C"]),
        "Occupancy_Rate_Percent": float(row["Occupancy_Rate_Percent"]),
        "Daylight_Utilization_Percent": float(row["Daylight_Utilization_Percent"]),
        "Renewable_Energy_Output_kW": float(row["Renewable_Energy_Output_kW"]),
    }])
    feat[["Building_Type"]] = store.sim_encoder.transform(feat[["Building_Type"]])
    pred_hvac = float(store.hvac_model.predict(feat)[0])
    pred_grid = float(store.grid_model.predict(feat)[0])
    return {
        "building_id": building_id,
        "model_source": "Physics-Informed Simulated Operational Model (HistGradientBoosting)",
        "inputs_used": {"hour_of_day": hour_of_day, "outdoor_temp_c": outdoor_temp_c},
        "predicted_hvac_load_kw": round(pred_hvac, 2),
        "predicted_hourly_grid_kwh": round(pred_grid, 2),
        "reported_csv_hvac_kw": round(float(row["HVAC_Load_kW"]), 2),
    }


def tool_detect_anomalies(store: EcoPulseStore, building_id: str) -> dict[str, Any]:
    match = store.df[store.df["Building_ID"] == building_id]
    if match.empty:
        return {"error": f"Building_ID {building_id} not found."}
    row = match.iloc[0]
    evidence = build_anomaly_evidence(row)
    return {
        "building_id": building_id,
        "is_anomalous": bool(row["Is_Anomalous"]),
        "ml_anomaly_score": float(row["ML_Anomaly_Score"]),
        "combined_risk_score": float(row["Combined_Risk_Score"]),
        "anomaly_count": len(evidence),
        "evidence": evidence,
    }


def tool_assess_comfort(store: EcoPulseStore, building_id: str, overrides: dict[str, Any] | None = None) -> dict[str, Any]:
    data = tool_get_building_data(store, building_id)
    if "error" in data:
        return data
    if overrides:
        data.update(overrides)
    return {"building_id": building_id, **assess_comfort(data)}


def tool_run_optimisation(store: EcoPulseStore, building_id: str, overrides: dict[str, Any] | None = None) -> dict[str, Any]:
    data = tool_get_building_data(store, building_id)
    if "error" in data:
        return data
    if overrides:
        data.update(overrides)
    res = run_constrained_optimisation(data)
    # Keep tool payload compact for LLM context while returning full structured metrics
    compact_res = {k: v for k, v in res.items() if k != "telemetry_viz"}
    return {"building_id": building_id, **compact_res}


def tool_top_anomalous_buildings(store: EcoPulseStore, building_type: str | None = None, limit: int = 5) -> dict[str, Any]:
    sub = store.df
    if building_type:
        sub = sub[sub["Building_Type"].str.lower() == building_type.lower()]
    top = sub.sort_values("Combined_Risk_Score", ascending=False).head(limit)
    items = []
    for _, r in top.iterrows():
        ev = build_anomaly_evidence(r)
        items.append({
            "building_id": r["Building_ID"],
            "building_type": r["Building_Type"],
            "combined_risk_score": float(r["Combined_Risk_Score"]),
            "hvac_load_kw": float(r["HVAC_Load_kW"]),
            "occupancy_rate_pct": float(r["Occupancy_Rate_Percent"]),
            "co2_ppm": float(r["CO2_Concentration_ppm"]),
            "top_issue": ev[0]["type"] if ev else "Multivariate Outlier",
        })
    return {"count": len(items), "buildings": items}


def _execute_tool(
    store: EcoPulseStore, name: str, args: dict[str, Any], default_id: str, overrides: dict[str, Any] | None
) -> dict[str, Any]:
    bid = str(args.get("building_id") or default_id).upper()
    if name == "get_building_data":
        return tool_get_building_data(store, bid)
    if name == "query_portfolio_anomalies":
        return tool_top_anomalous_buildings(store, building_type=args.get("building_type"), limit=int(args.get("limit", 5)))
    if name == "detect_anomalies":
        return tool_detect_anomalies(store, bid)
    if name == "assess_comfort":
        return tool_assess_comfort(store, bid, overrides=overrides if bid == default_id else None)
    if name == "predict_energy_demand":
        return tool_predict_energy_demand(
            store,
            bid,
            hour_of_day=int(args.get("hour_of_day", 14)),
            outdoor_temp_c=float(args.get("outdoor_temp_c", 32.0)),
        )
    if name == "run_constrained_optimisation":
        return tool_run_optimisation(store, bid, overrides=overrides if bid == default_id else None)
    return {"error": f"Unknown tool: {name}"}


def _run_groq_tool_loop(
    store: EcoPulseStore,
    query: str,
    target_id: str,
    overrides: dict[str, Any] | None,
) -> tuple[str, list[dict[str, Any]], str, dict[str, Any] | None] | None:
    """Execute genuine multi-step Groq tool-calling loop; never logs or exposes API key."""
    key, model, _ = _get_groq_config()
    if not key:
        return None

    override_note = f" Active simulator overrides for {target_id}: {json.dumps(overrides)}" if overrides else ""
    messages: list[dict[str, Any]] = [
        {
            "role": "system",
            "content": (
                "You are Alveo Facility Advisor, an expert green-building HVAC and energy engineer. "
                "STRICT SCOPE GUARDRAIL: You ONLY answer questions directly related to Alveo Agent, building telemetry "
                "(the 9,400-building portfolio), HVAC/lighting/solar/battery systems, ASHRAE 55/62.1 comfort and IAQ, "
                "ML anomaly detection & energy demand forecasting, and facility optimisation. If a request is off-topic "
                "(e.g., general math/arithmetic like '2+2', trivia, jokes, recipes, unrelated coding, or general chat), "
                "politely refuse in 1-2 sentences without answering the off-topic question, and invite the user to ask "
                "about a Building ID or HVAC/comfort audit instead. "
                "For all valid building/energy requests, ALWAYS call the provided Python tools to inspect real building "
                "telemetry, anomalies, comfort, and optimisation outputs before answering. Cite ONLY exact numbers "
                "returned by tools. Never invent figures, never claim autonomous physical HVAC actuation, and state "
                "clearly that energy changes are simulated estimates requiring human approval. Keep your response "
                "concise, structured, and easy for a facility manager to read."
            ),
        },
        {
            "role": "user",
            "content": f"Selected active building: {target_id}.{override_note}\nUser request: {query}",
        },
    ]

    trace: list[dict[str, Any]] = []
    last_opt: dict[str, Any] | None = None
    active_bid = target_id

    try:
        with httpx.Client(timeout=18.0) as client:
            for _ in range(4):
                resp = client.post(
                    GROQ_URL,
                    headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
                    json={
                        "model": model,
                        "messages": messages,
                        "tools": TOOL_SCHEMAS,
                        "tool_choice": "auto",
                        "temperature": 0.2,
                        "reasoning_effort": "low",
                        "max_tokens": 1200,
                    },
                )
                if resp.status_code != 200:
                    return None
                msg = resp.json()["choices"][0]["message"]
                messages.append(msg)
                tool_calls = msg.get("tool_calls") or []
                if not tool_calls:
                    final_text = (msg.get("content") or "").strip()
                    if not final_text:
                        return None
                    return final_text, trace, active_bid, last_opt

                for tc in tool_calls:
                    fn_name = tc["function"]["name"]
                    try:
                        fn_args = json.loads(tc["function"].get("arguments") or "{}")
                    except json.JSONDecodeError:
                        fn_args = {}
                    out = _execute_tool(store, fn_name, fn_args, target_id, overrides)
                    if fn_name == "query_portfolio_anomalies" and out.get("buildings"):
                        active_bid = str(out["buildings"][0]["building_id"])
                    elif fn_args.get("building_id"):
                        active_bid = str(fn_args["building_id"]).upper()
                    if fn_name == "run_constrained_optimisation" and "error" not in out:
                        last_opt = out
                    trace.append({"tool": fn_name, "input": fn_args, "output": out})
                    messages.append({
                        "role": "tool",
                        "tool_call_id": tc["id"],
                        "content": json.dumps(out, default=str)[:5500],
                    })

            # Final synthesis if loop exhausted tool rounds
            resp = client.post(
                GROQ_URL,
                headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
                json={
                    "model": model,
                    "messages": messages,
                    "temperature": 0.2,
                    "reasoning_effort": "low",
                    "max_tokens": 1200,
                },
            )
            if resp.status_code == 200:
                text = (resp.json()["choices"][0]["message"].get("content") or "").strip()
                if text:
                    return text, trace, active_bid, last_opt
    except Exception:
        return None
    return None


def generate_building_ai_brief(
    store: EcoPulseStore, building_id: str, overrides: dict[str, Any] | None = None
) -> dict[str, Any]:
    """Generate a concise 2-sentence plain-English Groq executive brief grounded in live optimiser & anomaly outputs."""
    b_data = tool_get_building_data(store, building_id)
    if "error" in b_data:
        return {"building_id": building_id, "source": "error", "brief": b_data["error"]}

    if overrides:
        b_data.update(overrides)
    opt = run_constrained_optimisation(b_data)
    anom = tool_detect_anomalies(store, building_id)

    key, _, fast_model = _get_groq_config()
    if key:
        try:
            payload_summary = {
                "building_id": building_id,
                "building_type": b_data["building_type"],
                "occupancy_pct": b_data["occupancy_rate_pct"],
                "baseline": {
                    "net_grid_kw": opt["baseline"]["net_grid_kw"],
                    "temp_c": opt["baseline"]["indoor_temp_c"],
                    "co2_ppm": opt["baseline"]["co2_ppm"],
                    "comfort": opt["baseline"]["comfort_score"],
                },
                "optimised": {
                    "net_grid_kw": opt["optimised"]["net_grid_kw"],
                    "comfort": opt["optimised"]["comfort_score"],
                },
                "impact": opt["impact"],
                "top_anomalies": [e["type"] for e in anom["evidence"][:3]],
                "actions": [r["recommended_adjustment"] for r in opt["recommendations"][:3]],
            }
            with httpx.Client(timeout=15.0) as client:
                r = client.post(
                    GROQ_URL,
                    headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
                    json={
                        "model": fast_model,
                        "messages": [
                            {
                                "role": "system",
                                "content": "Write exactly 2 crisp, jargon-free sentences for a building manager summarizing the real problem and safe fix using ONLY the provided numbers.",
                            },
                            {"role": "user", "content": json.dumps(payload_summary)},
                        ],
                        "temperature": 0.2,
                        "reasoning_effort": "low",
                        "max_tokens": 800,
                    },
                )
                if r.status_code == 200:
                    txt = (r.json()["choices"][0]["message"].get("content") or "").strip()
                    if txt:
                        return {"building_id": building_id, "source": f"Groq ({fast_model})", "brief": txt}
        except Exception:
            pass

    imp = opt["impact"]
    return {
        "building_id": building_id,
        "source": "Deterministic Fallback",
        "brief": (
            f"{building_id} is {round(b_data['occupancy_rate_pct'])}% occupied at {opt['baseline']['indoor_temp_c']}°C "
            f"drawing {opt['baseline']['net_grid_kw']:.0f} kW. Alveo recommends {len(opt['recommendations'])} "
            f"safe adjustments (~{imp['net_grid_saved_kw']:+.1f} kW) while moving comfort to {opt['optimised']['comfort_score']}/100."
        ),
    }


DOMAIN_KEYWORDS = (
    "building", "hvac", "chiller", "ahu", "vav", "ventilation", "airflow", "air",
    "co2", "pm2.5", "pm25", "iaq", "comfort", "ashrae", "temp", "temperature",
    "humidity", "thermal", "light", "lighting", "daylight", "solar", "pv",
    "renewable", "battery", "grid", "kwh", "kw", "energy", "power", "load",
    "watt", "occupancy", "occupied", "sensor", "equipment", "failure",
    "maintenance", "anomaly", "anomalies", "fault", "mismatch", "waste", "risk",
    "efficiency", "optimis", "optimiz", "save", "saving", "cut", "reduce",
    "setpoint", "forecast", "predict", "model", "cluster", "kmeans", "k-means",
    "isolation", "histgradient", "random forest", "ridge", "dataset", "csv",
    "eda", "lifecycle", "commercial", "institutional", "industrial", "mixed_use",
    "residential", "alveo", "ecopulse", "facility", "audit", "recommend",
    "approval", "inspect", "brief", "floor", "zone", "room", "stuffy", "cool",
    "heat", "warm", "cold", "green", "carbon", "emission",
)


def _is_in_domain_query(query: str) -> bool:
    """Return True only when the query pertains to building telemetry, HVAC/comfort, ML, or Alveo."""
    q = (query or "").strip()
    if not q:
        return False
    q_lower = q.lower()
    if re.search(r"gb_\d{6}", q_lower):
        return True
    if any(kw in q_lower for kw in DOMAIN_KEYWORDS):
        return True
    # Reject bare arithmetic/expressions (e.g., "2+2", "what is 15 * 3")
    if re.search(r"\b\d+\s*[\+\-\*/\^x]\s*\d+\b", q_lower):
        return False
    # Allow brief contextual references to the active building in view
    if any(phrase in q_lower for phrase in ("this one", "current one", "status", "summary", "how to fix", "what should i do")):
        return True
    return False


def run_facility_agent(
    store: EcoPulseStore,
    query: str,
    building_id: str | None = None,
    overrides: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Hybrid orchestrator: executes Groq server-side tool-calling, with deterministic offline fallback."""
    m_id = re.search(r"GB_\d{6}", query.upper())
    target_id = (
        m_id.group(0)
        if m_id
        else (building_id or str(store.df.sort_values("Combined_Risk_Score", ascending=False).iloc[0]["Building_ID"]))
    )

    if not _is_in_domain_query(query):
        return {
            "building_id": target_id,
            "orchestrator": "Alveo Domain Scope Guard",
            "response": (
                f"I am **Alveo Facility Advisor** — I can only answer questions related to our green-building "
                f"telemetry, HVAC & lighting waste, ASHRAE thermal/CO2 comfort, ML predictions, or optimisation plans.\n\n"
                f"Try asking something like: *\"Audit {target_id} and explain how to save power safely.\"* or "
                f"*\"Check whether {target_id} has stuffy air or comfort issues.\"*"
            ),
            "tool_trace": [],
            "optimisation_plan": None,
            "approval_required": False,
        }

    groq_out = _run_groq_tool_loop(store, query, target_id, overrides)
    if groq_out is not None:
        answer, trace, resolved_bid, opt_plan = groq_out
        if opt_plan is None:
            full_opt = tool_run_optimisation(store, resolved_bid, overrides=overrides if resolved_bid == target_id else None)
            if "error" not in full_opt:
                opt_plan = full_opt
                trace.append({"tool": "run_constrained_optimisation", "input": {"building_id": resolved_bid}, "output": full_opt})
        _, model, _ = _get_groq_config()
        return {
            "building_id": resolved_bid,
            "orchestrator": f"Groq Tool-Calling Agent ({model})",
            "response": answer,
            "tool_trace": trace,
            "optimisation_plan": opt_plan,
            "approval_required": opt_plan is not None,
        }

    # Deterministic offline tool-calling fallback
    q_lower = query.lower()
    trace: list[dict[str, Any]] = []
    if any(w in q_lower for w in ["top", "worst", "portfolio", "which buildings", "highest risk"]):
        b_type = next(
            (t for t in ["Commercial", "Institutional", "Industrial", "Mixed_Use", "Residential"] if t.lower() in q_lower),
            None,
        )
        top_res = tool_top_anomalous_buildings(store, building_type=b_type, limit=5)
        trace.append({"tool": "query_portfolio_anomalies", "input": {"building_type": b_type, "limit": 5}, "output": top_res})
        if top_res["buildings"]:
            target_id = top_res["buildings"][0]["building_id"]

    b_data = tool_get_building_data(store, target_id)
    trace.append({"tool": "get_building_data", "input": {"building_id": target_id}, "output": b_data})
    if "error" in b_data:
        return {
            "building_id": target_id,
            "orchestrator": "Deterministic Tool Router (Offline Fallback)",
            "response": f"Could not locate `{target_id}`. Select a valid Building ID such as `GB_100000`.",
            "tool_trace": trace,
            "optimisation_plan": None,
            "approval_required": False,
        }

    anom = tool_detect_anomalies(store, target_id)
    trace.append({"tool": "detect_anomalies", "input": {"building_id": target_id}, "output": anom})
    comfort = tool_assess_comfort(store, target_id, overrides=overrides)
    trace.append({"tool": "assess_comfort", "input": {"building_id": target_id}, "output": comfort})
    pred = tool_predict_energy_demand(store, target_id)
    trace.append({"tool": "predict_energy_demand", "input": {"building_id": target_id}, "output": pred})
    opt = tool_run_optimisation(store, target_id, overrides=overrides)
    trace.append({"tool": "run_constrained_optimisation", "input": {"building_id": target_id}, "output": opt})

    imp = opt["impact"]
    base = opt["baseline"]
    opt_s = opt["optimised"]
    ev_lines = "\n".join(f"- **{e['type']} ({e['severity']}):** {e['detail']}" for e in anom["evidence"]) or "- No critical threshold breaches detected."
    rec_lines = "\n".join(
        f"- **{r['system']}:** {r['recommended_adjustment']} (*{r['predicted_energy_impact']}*)"
        for r in opt["recommendations"]
    )
    answer = (
        f"### Diagnostic & Optimisation Brief for `{target_id}` ({b_data['building_type']} — {b_data['lifecycle_stage']})\n"
        f"**1. Telemetry & Anomaly Findings (Risk {anom['combined_risk_score']}/100):**\n{ev_lines}\n\n"
        f"**2. Comfort & Safety Check:** Baseline Comfort Score is **{base['comfort_score']}/100** ({base['comfort_status']}). "
        f"Forecasted 14:00 peak HVAC load is **{pred['predicted_hvac_load_kw']} kW**.\n\n"
        f"**3. Constrained Recommendations (Pending Human Approval):**\n{rec_lines}\n\n"
        f"**4. Simulated Scenario Impact (8h window):** Net grid load moves **{base['net_grid_kw']} kW -> {opt_s['net_grid_kw']} kW** "
        f"(**{imp['net_grid_saved_kw']:+.2f} kW / {imp['net_grid_reduction_pct']:+.1f}%**, est. **${imp['est_8h_cost_saved_usd']:.2f}**), "
        f"comfort **{base['comfort_score']} -> {opt_s['comfort_score']}**."
    )
    return {
        "building_id": target_id,
        "orchestrator": "Deterministic Tool Router (Offline Fallback)",
        "response": answer,
        "tool_trace": trace,
        "optimisation_plan": opt,
        "approval_required": True,
    }
