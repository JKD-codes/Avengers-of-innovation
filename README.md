<div align="center">

<img src="frontend/public/brand-logo.jpg" alt="Alveo Agent Logo" width="92" />

# Alveo Agent

### *The Intelligence Layer for Greener Buildings*

[![Team](https://img.shields.io/badge/TEAM27-Avengers%20of%20Innovation-F5B942?style=for-the-badge)](https://github.com/JKD-codes/Avengers-of-innovation)
[![Hackathon](https://img.shields.io/badge/TRIGON%202.0-Code401%20%7C%20Energy%20%26%20Resilience-B9E769?style=for-the-badge)](#)
[![Backend](https://img.shields.io/badge/FastAPI-Python%20ML-1C1E20?style=for-the-badge&logo=fastapi&logoColor=F5B942)](#architecture)
[![Frontend](https://img.shields.io/badge/React%2018-Three.js%20%2B%20GSAP-1C1E20?style=for-the-badge&logo=react&logoColor=B9E769)](#architecture)

**Software-first building intelligence platform combining explainable ML anomaly detection, physics-informed operational forecasting, ASHRAE-constrained HVAC/lighting optimisation, interactive 3D architectural thermal visualisation, and a server-side tool-using Facility Advisor.**

</div>

> **Why "Alveo"?** Named after *alveoli* — the living exchange units of lungs that balance oxygen, CO₂, and thermal equilibrium on every breath. Just like lungs never choke airflow to save energy, **Alveo Agent** monitors a building's thermal pulse and cuts HVAC/lighting waste without ever sacrificing occupant comfort or indoor air quality.

---

## Overview

Commercial and institutional buildings waste substantial electricity when HVAC plants and lighting arrays run out of step with real occupancy, daylight availability, or thermal comfort targets. **Alveo Agent** transforms existing building telemetry into explainable, comfort-guarded operational recommendations with transparent simulated savings and mandatory human approval before action.

### What Makes Alveo Agent Different

- **Comfort-Constrained, Not Blindly Throttled:** Never cuts HVAC energy at the expense of occupant wellbeing. Every recommendation respects **ASHRAE 55** thermal limits (`21.5–25.0°C`, `30–60% RH`), **ASHRAE 62.1** air quality (`CO2 <= 1000 ppm`), and hardware reliability guardrails (`Sensor_Health_Index >= 58%`, `Equipment_Failure_Risk <= 0.72`).
- **Scientifically Honest ML Pipeline:** Audits raw CSV correlations directly on startup rather than fabricating forecasting claims on non-time-series data, separating cross-sectional ML from clearly labelled simulated hourly operational forecasting.
- **Genuine Tool-Using Facility Agent:** Server-side Groq tool calling (`openai/gpt-oss-120b` & `openai/gpt-oss-20b`) invokes real Python ML, comfort, and optimisation functions (with deterministic fallback if offline) and waits for human approval (`Simulated Execution Only`).
- **Architectural 3D Digital Twin:** Interactive `Three.js` multi-floor cutaway with room thermal overlays (`Red/Amber` warm vs `Blue` cool zones), rooftop PV & chiller plant focus presets, dual Graphite Dark / Champagne Light themes, and smooth `GSAP` transitions.

---

## Core Capabilities

| Workspace Module | What It Delivers |
|---|---|
| **3D Twin & Optimiser** | Interactive multi-floor Three.js architectural cutaway (`Full Building`, `Zoom Hottest Floor`, `Zoom Office Interior`, `Zoom HVAC Chillers`, `Zoom Rooftop Solar`), before-vs-after net grid & comfort impact, safe recommended actions, AI executive brief, and human-in-the-loop approval logging. |
| **EDA & Faults** | Portfolio-wide telemetry exploration across **9,400** buildings with sequential/risk sorting, building-type and anomaly-only filters, paginated fault evidence tables, 6 engineered waste metrics, and ASHRAE breach prevalence breakdowns. |
| **ML Models** | Transparent raw CSV feasibility audit, **Isolation Forest + 5-rule anomaly scoring**, **K-Means (`k=4`)** building persona clustering, and chronological hourly operational benchmarks comparing **Ridge**, **Random Forest**, and **HistGradientBoosting**. |
| **Alveo Facility Advisor** | Docked right-hand Copilot drawer featuring a 4-tile **Live Telemetry Snapshot**, quick audit prompts, multi-line natural-language queries, verifiable tool-execution traces, and before/after scenario tables. |

---

## Architecture

```mermaid
flowchart LR
    CSV["Supplied Telemetry CSV<br/>(9,400 buildings, 40 cols)"] --> DE["backend/data_engine.py<br/>Validation · Feature Eng · ML"]
    DE --> ISO["Isolation Forest + Rules<br/>(Anomaly & Risk 0–99.9)"]
    DE --> KM["K-Means (k=4)<br/>(Operational Personas)"]
    DE --> SIM["Physics-Informed Hourly Sim<br/>(80 bldgs × 48h = 3,840 rows)"]
    SIM --> HGB["Ridge · Random Forest ·<br/>HistGradientBoosting"]

    OPT["backend/optimiser.py<br/>ASHRAE 55 / 62.1 Guardrails"] --> API
    DE --> API["backend/server.py<br/>FastAPI + Static SPA"]
    AGT["backend/agent.py<br/>Groq Tool-Calling + Fallback"] --> API
    AGT <-->|Server-side .env key| GROQ["Groq API<br/>gpt-oss-120b / gpt-oss-20b"]

    API <--> UI["React 18 + Vite Frontend<br/>Three.js 3D Twin · GSAP · Copilot"]
```

---

## Data Validation & Machine Learning Pipeline

### 1. Honest Dataset Audit (`backend/data_engine.py`)
On startup, `EcoPulseStore` audits `green_building_lifecycle_sustainability_dataset.csv` directly:
- **Shape & Integrity:** **9,400** building-level rows, cross-sectional snapshot with **zero timestamps**.
- **Statistical Feasibility:** Maximum pairwise linear correlation across numeric telemetry is `|r| <= 0.0344`, meaning raw cross-sectional 5-fold CV regressions yield near-zero predictability (`R² ≈ -0.003` to `-0.007`).
- **Architectural Response:** Instead of fabricating time-series claims on static data, EcoPulse splits the ML stack into two transparent tracks:
  1. **Real-CSV Intelligence (9,400 supplied buildings):** Engineered domain ratios, Multivariate Anomaly Detection, and Unsupervised Operational Clustering.
  2. **Labelled Simulated Operational Forecasting (3,840 hourly rows):** Physics-informed `48h` hourly schedules seeded from 80 `Operation`-stage buildings (`Hour_Index < 36` train / `36–47` chronological holdout test), explicitly badged **`Simulated`** across the API and UI.

### 2. Engineered Operational Features
| Feature | Formula | Purpose |
|---|---|---|
| `HVAC_Intensity_kW_m2` | `HVAC_Load_kW / Floor_Area_m2` | Normalises cooling/heating draw by building scale |
| `HVAC_per_Occupant_kW` | `HVAC_Load_kW / max(1, Occupancy_Count)` | Surfaces over-conditioned low-occupancy spaces |
| `Net_Grid_Load_kW` | `max(0, HVAC + Lighting - Renewable)` | Measures true net electrical grid demand after solar |
| `Occ_HVAC_Waste_Ratio` | `(HVAC_Load_kW / 600) * (1 - Occupancy_Rate / 100)` | Ranks unscheduled HVAC waste severity |
| `Daylight_Waste_Index` | `(Lighting_Load_kW / 250) * (Daylight_Pct / 100)` | Flags artificial lighting left high in strong daylight |
| `Thermal_Discomfort_Delta_C` | `\|Indoor_Temperature_C - 23.2\|` | Quantifies distance from ASHRAE 55 midpoint |

### 3. Models Trained at Startup
- **Anomaly Screening:** `IsolationForest(n_estimators=120, contamination=0.08)` across 12 telemetry features blended with 5 deterministic building fault rules into `Combined_Risk_Score` (`0–99.9`).
- **Portfolio Segmentation:** `KMeans(n_clusters=4)` over standardised operational waste, comfort deviation, CO2, net grid, and failure-risk features (`silhouette_score` & `calinski_harabasz` reported live via `/api/predictive`).
- **Operational Forecasting (`Simulated` hourly track):** Compares `Ridge (Baseline)`, `RandomForestRegressor`, and `HistGradientBoostingRegressor` with permutation feature importance for both `HVAC_Load_kW` and `Grid_Energy_Consumption_kWh`.

---

## Safety Guardrails & Optimisation Engine

`backend/optimiser.py` solves three competing objectives simultaneously (`Energy Reduction`, `ASHRAE 55 Thermal Comfort`, `ASHRAE 62.1 IAQ`):

| Guardrail / Constraint | Threshold / Rule | Behaviour When Triggered |
|---|---|---|
| **Thermal Comfort Band (ASHRAE 55)** | `21.5°C – 25.0°C`, `30% – 60% RH` | Prevents setpoint setback from pushing zones into discomfort; restores cooling/heating if already breached |
| **Fresh Air / IAQ Floor (ASHRAE 62.1)** | `CO2 <= 1000 ppm` | Blocks HVAC throttling when stale air builds up; allocates supplemental fresh-air ventilation |
| **Sensor & Equipment Lockout** | `Sensor_Health >= 58%`, `Failure_Risk <= 0.72` | Caps automated setpoint changes to `<= 1.0°C` and queues technician inspection (`REC-GUARD`) |
| **Human-in-the-Loop Execution** | Mandatory operator sign-off | All approvals record `"Simulated Execution Only (No Physical BMS Write)"` |

---

## Tool-Using Facility Agent

`backend/agent.py` exposes six structured Python tools to Groq tool calling (key read exclusively server-side from `.env`) with automatic deterministic fallback when no API key is configured:

1. `get_building_data(building_id)` — Fetch supplied telemetry & metadata
2. `query_portfolio_anomalies(building_type, limit)` — Retrieve highest-risk buildings
3. `detect_anomalies(building_id)` — Isolation Forest + ASHRAE fault diagnostics
4. `assess_comfort(building_id)` — ASHRAE 55 thermal & ASHRAE 62.1 IAQ check
5. `predict_energy_demand(building_id, hour_of_day, outdoor_temp_c)` — `HistGradientBoosting` forecast
6. `run_constrained_optimisation(building_id)` — Execute full 3-objective optimiser & safety checks

---

## API Reference

FastAPI serves both the REST API (`/api/*`) and the built SPA bundle from `frontend/dist`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health + loaded building & simulated row counts |
| `GET` | `/api/overview` | Portfolio KPIs, breakdowns by building type & lifecycle stage, top anomalies, EDA & raw audit |
| `GET` | `/api/buildings` | Filterable, searchable, paginated building explorer (`building_type`, `anomalous_only`, `sort_by`, `limit`, `offset`) |
| `GET` | `/api/building/{building_id}` | Full building telemetry, anomaly evidence, and constrained optimisation plan |
| `POST` | `/api/simulate` | Run what-if ASHRAE optimisation against custom `SimulateRequest` parameters |
| `GET` | `/api/predictive` | Raw CSV audit, K-Means clustering metrics, and hourly model benchmarks (`R²`, `RMSE`, `MAE`) |
| `POST` | `/api/agent/chat` | Query the multi-tool Facility Advisor |
| `POST` | `/api/agent/brief` | Generate a 2-sentence plain-English executive brief grounded in live optimiser outputs |
| `POST` / `GET` | `/api/agent/approve`, `/api/agent/approvals` | Record and list simulated operator approvals |

---

## Project Structure

```text
Avengers-of-innovation/
├── backend/
│   ├── __init__.py
│   ├── agent.py             # Server-side Groq tool-calling orchestrator + deterministic fallback
│   ├── data_engine.py       # CSV audit, feature engineering, IsolationForest, K-Means & forecasting
│   ├── optimiser.py         # ASHRAE 55 / 62.1 constrained HVAC, lighting & battery dispatch engine
│   └── server.py            # FastAPI application + static frontend/dist SPA mount
├── frontend/
│   ├── dist/                # Pre-built production bundle served directly by FastAPI
│   ├── index.html           # Bricolage Grotesque, Instrument Sans, JetBrains Mono + theme bootstrap
│   ├── package.json         # React 18, Vite 5, Three.js, GSAP, Lucide React
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx          # Main workspace shell, EDA/ML views, docked Facility Advisor drawer
│       ├── index.css        # Graphite Dark (#101112 / #F5B942 / #B9E769) & Champagne Light themes
│       └── components/
│           ├── ArchIcons.jsx          # Custom architectural SVG icons & EcoPulseMark emblem
│           ├── BootSequence.jsx       # GPU-accelerated GSAP startup boot sequence
│           ├── BuildingArchitectViz.jsx
│           ├── BuildingSelect.jsx     # Custom accessible building & filter dropdowns
│           ├── LandingView.jsx        # Hero architectural showcase & theme switcher
│           ├── SvgCharts.jsx
│           ├── TelemetryCharts.jsx    # Custom SVG Actual-vs-Predicted & horizontal bar charts
│           └── ThreeBuildingTwin.jsx  # Interactive Three.js floor/zone thermal 3D cutaway
├── description.txt          # Dataset column definitions
└── .gitignore               # Excludes .env secrets, raw CSV dataset, PDFs, node_modules & caches
```

> **Privacy & Dataset Notice:** `.env` credentials and the supplied hackathon dataset (`green_building_lifecycle_sustainability_dataset.csv`) are excluded from version control via `.gitignore`. Place the CSV in the repository root before starting the server.

---

## Getting Started

### Prerequisites
- **Python 3.10+** with `fastapi`, `uvicorn`, `pandas`, `numpy`, `scikit-learn`, `httpx`, `python-dotenv`, `pydantic`
- **Node.js 18+** (only needed if rebuilding or developing the frontend)
- Place `green_building_lifecycle_sustainability_dataset.csv` in the project root directory

### 1. Configure Environment (Optional — for Live Groq Tool Calling)
Create a `.env` file in the repository root:
```env
GROQ_API_KEY=gsk_your_key_here
GROQ_MODEL=openai/gpt-oss-120b
GROQ_FAST_MODEL=openai/gpt-oss-20b
```
*(Without `GROQ_API_KEY`, the agent automatically runs in deterministic tool mode using the same Python ML and optimisation functions.)*

### 2. Run Locally (Single Command)
Because `backend/server.py` serves the pre-built `frontend/dist` bundle directly:

```bash
uvicorn backend.server:app --host 127.0.0.1 --port 8000
```

Open **[http://127.0.0.1:8000](http://127.0.0.1:8000)** in your browser (or explore OpenAPI docs at `http://127.0.0.1:8000/docs`).

### 3. Frontend Development / Rebuild (Optional)
```bash
cd frontend
npm install
npm run dev      # Vite dev server on http://127.0.0.1:5173
npm run build    # Rebuild frontend/dist for FastAPI production serving
```

---

## Team

- **Team Code:** `TEAM27` — **Avengers of Innovation**
- **Challenge:** `Code401` — *Green Building HVAC & Comfort Optimization Agent* (TRIGON 2.0 Data Hackathon 2026)

---

*Built with transparent telemetry validation, ASHRAE comfort guardrails, and human-approved optimisation.*
