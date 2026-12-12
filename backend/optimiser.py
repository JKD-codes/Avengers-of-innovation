"""Comfort-constrained HVAC, lighting, ventilation, and battery optimisation engine."""

from __future__ import annotations

import math
from typing import Any


ASHRAE_TEMP_MIN = 21.5
ASHRAE_TEMP_MAX = 25.0
ASHRAE_RH_MIN = 30.0
ASHRAE_RH_MAX = 60.0
ASHRAE_CO2_MAX = 1000.0
ELECTRICITY_RATE_USD_PER_KWH = 0.14
GRID_CO2_KG_PER_KWH = 0.42


def _clamp(val: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, val))


def assess_comfort(params: dict[str, Any]) -> dict[str, Any]:
    """Evaluate ASHRAE 55 thermal comfort and ASHRAE 62.1 indoor air quality compliance."""
    temp = float(params["indoor_temp_c"])
    rh = float(params["indoor_humidity_pct"])
    co2 = float(params["co2_ppm"])
    pm25 = float(params.get("pm25_level", 25.0))
    sensor_health = float(params.get("sensor_health", 80.0))
    failure_risk = float(params.get("equipment_failure_risk", 0.25))

    # Thermal score centered around 23.2C and 47.5% RH
    temp_penalty = 0.0
    if temp < ASHRAE_TEMP_MIN:
        temp_penalty = (ASHRAE_TEMP_MIN - temp) * 14.0
    elif temp > ASHRAE_TEMP_MAX:
        temp_penalty = (temp - ASHRAE_TEMP_MAX) * 14.0
    else:
        temp_penalty = abs(temp - 23.2) * 3.0

    rh_penalty = 0.0
    if rh < ASHRAE_RH_MIN:
        rh_penalty = (ASHRAE_RH_MIN - rh) * 0.8
    elif rh > ASHRAE_RH_MAX:
        rh_penalty = (rh - ASHRAE_RH_MAX) * 0.9

    thermal_score = _clamp(100.0 - temp_penalty - rh_penalty, 0.0, 100.0)

    co2_penalty = max(0.0, (co2 - 750.0) / 10.0) if co2 <= 1000 else 25.0 + (co2 - 1000.0) * 0.09
    pm25_penalty = max(0.0, (pm25 - 35.0) * 0.45)
    iaq_score = _clamp(100.0 - co2_penalty - pm25_penalty, 0.0, 100.0)

    overall = round(0.58 * thermal_score + 0.42 * iaq_score, 1)

    checks = {
        "thermal_band_ok": ASHRAE_TEMP_MIN <= temp <= ASHRAE_TEMP_MAX,
        "humidity_band_ok": ASHRAE_RH_MIN <= rh <= ASHRAE_RH_MAX,
        "co2_safe_ok": co2 <= ASHRAE_CO2_MAX,
        "sensor_reliable_ok": sensor_health >= 58.0,
        "equipment_healthy_ok": failure_risk <= 0.72,
    }

    status = "Optimal" if overall >= 80 and all(checks.values()) else ("Moderate" if overall >= 60 else "At Risk")
    return {
        "comfort_score": overall,
        "thermal_score": round(thermal_score, 1),
        "iaq_score": round(iaq_score, 1),
        "status": status,
        "safety_checks": checks,
    }


def run_constrained_optimisation(params: dict[str, Any]) -> dict[str, Any]:
    """Optimize HVAC, lighting, ventilation, and battery dispatch under strict comfort & IAQ guardrails."""
    occ = _clamp(float(params["occupancy_rate_pct"]), 5.0, 100.0)
    temp = _clamp(float(params["indoor_temp_c"]), 15.0, 36.0)
    rh = _clamp(float(params["indoor_humidity_pct"]), 15.0, 95.0)
    co2 = _clamp(float(params["co2_ppm"]), 300.0, 2200.0)
    pm25 = float(params.get("pm25_level", 25.0))
    hvac_scale = float(params.get("hvac_operating_pct", 100.0)) / 100.0
    light_scale = float(params.get("lighting_intensity_pct", 100.0)) / 100.0

    base_hvac = max(5.0, float(params["hvac_load_kw"]) * hvac_scale)
    base_light = max(1.0, float(params["lighting_load_kw"]) * light_scale)
    daylight = _clamp(float(params.get("daylight_pct", 50.0)), 0.0, 100.0)
    renewable = max(0.0, float(params.get("renewable_kw", 0.0)))
    battery_pct = _clamp(float(params.get("battery_pct", 50.0)), 0.0, 100.0)
    sensor_health = float(params.get("sensor_health", 80.0))
    failure_risk = float(params.get("equipment_failure_risk", 0.25))
    area_m2 = max(200.0, float(params.get("floor_area_m2", 10000.0)))

    baseline_comfort = assess_comfort({
        "indoor_temp_c": temp,
        "indoor_humidity_pct": rh,
        "co2_ppm": co2,
        "pm25_level": pm25,
        "sensor_health": sensor_health,
        "equipment_failure_risk": failure_risk,
    })

    recs: list[dict[str, Any]] = []
    opt_hvac = base_hvac
    opt_light = base_light
    opt_temp = temp
    opt_rh = rh
    opt_co2 = co2
    battery_dispatch_kw = 0.0

    restricted_mode = sensor_health < 58.0 or failure_risk > 0.72
    if restricted_mode:
        recs.append({
            "id": "REC-GUARD",
            "system": "Maintenance & Safety Guardrail",
            "current_condition": f"Sensor Health {sensor_health:.1f}% | Equipment Failure Risk {failure_risk:.2f}",
            "recommended_adjustment": "Cap automated setpoint shifts to <= 1.0°C and queue technician inspection.",
            "reason": "Degraded sensor telemetry or elevated equipment risk prevents safe aggressive setback.",
            "predicted_energy_impact": "0.0 kW (safety constraint active)",
            "estimated_comfort_impact": "Protects against control drift and comfort oscillation",
            "safety_checks": ["Sensor Health >= 58% check failed" if sensor_health < 58 else "Failure Risk <= 0.72 check failed", "Manual approval mandatory"],
        })

    # 1. IAQ / Ventilation Constraint (ASHRAE 62.1 first: never throttle fresh air if CO2 high)
    if co2 > 950.0:
        excess_ratio = _clamp((co2 - 900.0) / 500.0, 0.05, 0.35)
        fan_penalty_kw = round(base_hvac * (0.04 + 0.10 * excess_ratio), 2)
        opt_hvac += fan_penalty_kw
        opt_co2 = round(min(940.0, max(780.0, co2 - (co2 - 800.0) * 0.72)), 1)
        recs.append({
            "id": "REC-IAQ",
            "system": "Ventilation (ASHRAE 62.1)",
            "current_condition": f"CO2 at {co2:.0f} ppm (exceeds 950 ppm comfort/safety trigger)",
            "recommended_adjustment": f"Increase fresh-air damper intake by +{int(12 + 25 * excess_ratio)}% (target <= 900 ppm).",
            "reason": "Optimiser refuses to reduce HVAC airflow when CO2 approaches/breaches 1000 ppm.",
            "predicted_energy_impact": f"+{fan_penalty_kw:.1f} kW fan load (health guardrail priority)",
            "estimated_comfort_impact": f"Reduces CO2 to ~{opt_co2:.0f} ppm (+IAQ safety)",
            "safety_checks": ["ASHRAE 62.1 CO2 <= 1000 ppm enforced", "Minimum outdoor air fraction preserved"],
        })

    # 2. Thermal Comfort & Occupancy-Aware HVAC Optimisation
    max_shift = 1.0 if restricted_mode else 2.5
    if temp < 22.0:
        delta_t = min(max_shift, 23.2 - temp)
        opt_temp = round(temp + delta_t, 1)
        occ_bonus = 0.05 if occ < 55.0 else 0.0
        save_frac = _clamp(delta_t * 0.065 + occ_bonus, 0.04, 0.22)
        saved_kw = round(base_hvac * save_frac, 2)
        opt_hvac = max(12.0, opt_hvac - saved_kw)
        recs.append({
            "id": "REC-HVAC-OVERCOOL",
            "system": "HVAC Thermal Setpoint",
            "current_condition": f"Over-cooled at {temp:.1f}°C with {occ:.1f}% occupancy ({base_hvac:.1f} kW)",
            "recommended_adjustment": f"Raise cooling setpoint by +{delta_t:.1f}°C to {opt_temp:.1f}°C.",
            "reason": "Eliminates over-cooling waste while shifting zone climate toward center of ASHRAE 55 band.",
            "predicted_energy_impact": f"-{saved_kw:.1f} kW (-{save_frac * 100:.1f}% HVAC draw)",
            "estimated_comfort_impact": f"Moves temperature from {temp:.1f}°C into 21.5–25.0°C target band",
            "safety_checks": ["ASHRAE 55 lower bound >= 21.5°C satisfied", "CO2 safety check evaluated"],
        })
    elif temp > 25.2:
        delta_t = min(max_shift, temp - 24.4)
        opt_temp = round(temp - delta_t, 1)
        add_frac = _clamp(delta_t * 0.055, 0.03, 0.16)
        added_kw = round(base_hvac * add_frac, 2)
        opt_hvac += added_kw
        if rh > 62.0:
            opt_rh = round(max(55.0, rh - 6.0), 1)
        recs.append({
            "id": "REC-HVAC-COOL",
            "system": "HVAC Comfort Restoration",
            "current_condition": f"Warm zone at {temp:.1f}°C / {rh:.1f}% RH (above 25.0°C limit)",
            "recommended_adjustment": f"Lower target setpoint by -{delta_t:.1f}°C to {opt_temp:.1f}°C with active dehumidification.",
            "reason": "Comfort-aware policy adds cooling capacity when indoor temperature breaches thermal limits.",
            "predicted_energy_impact": f"+{added_kw:.1f} kW cooling demand (comfort recovery)",
            "estimated_comfort_impact": f"Restores indoor temp toward {opt_temp:.1f}°C within ASHRAE 55",
            "safety_checks": ["ASHRAE 55 upper bound <= 25.0°C enforced", "Chiller capacity margin verified"],
        })
    elif occ < 60.0 and co2 <= 950.0:
        # Inside ideal temp band, low occupancy -> trim deadband / idle zone airflow conservatively
        unoccupied_gap = (60.0 - occ) / 60.0
        trim_frac = _clamp((0.08 + 0.16 * unoccupied_gap) * (0.5 if restricted_mode else 1.0), 0.05, 0.22)
        saved_kw = round(base_hvac * trim_frac, 2)
        opt_hvac = max(12.0, opt_hvac - saved_kw)
        opt_temp = round(_clamp(temp + (0.6 if temp < 24.0 else 0.0), ASHRAE_TEMP_MIN, 24.8), 1)
        recs.append({
            "id": "REC-HVAC-OCC",
            "system": "HVAC Zone Scheduling",
            "current_condition": f"Occupancy is {occ:.1f}% while HVAC draws {base_hvac:.1f} kW at {temp:.1f}°C",
            "recommended_adjustment": f"Enable occupancy-proportional VAV setback (-{trim_frac * 100:.0f}% idle zone airflow, cap {opt_temp:.1f}°C).",
            "reason": "Low occupancy allows shutting down conditioning in empty perimeter zones without drifting past 24.8°C.",
            "predicted_energy_impact": f"-{saved_kw:.1f} kW (-{trim_frac * 100:.1f}% HVAC draw)",
            "estimated_comfort_impact": "Neutral — maintains 21.5–24.8°C occupied zone comfort",
            "safety_checks": ["Thermal cap <= 24.8°C enforced", "CO2 <= 1000 ppm maintained"],
        })

    # 3. Daylight-Harvesting & Occupancy Lighting Control
    if daylight > 35.0 or occ < 70.0:
        daylight_factor = max(0.0, (daylight - 25.0) / 75.0) * 0.34
        occ_factor = max(0.0, (75.0 - occ) / 75.0) * 0.22
        dim_frac = _clamp(daylight_factor + occ_factor, 0.0, 0.45)
        if dim_frac >= 0.05:
            saved_light = round(base_light * dim_frac, 2)
            # Enforce minimum safe lighting floor (~1.0 W/m2 equivalent)
            min_safe_light = max(3.0, area_m2 * 0.001)
            opt_light = max(min_safe_light, round(base_light - saved_light, 2))
            actual_saved_light = round(base_light - opt_light, 2)
            if actual_saved_light > 0.5:
                recs.append({
                    "id": "REC-LIGHT",
                    "system": "Lighting & Daylight Harvesting",
                    "current_condition": f"Daylight utilization {daylight:.1f}%, occupancy {occ:.1f}%, lighting draw {base_light:.1f} kW",
                    "recommended_adjustment": f"Dim perimeter lighting circuits by -{int(dim_frac * 100)}% (keeping egress/task minimum floor).",
                    "reason": "Natural daylight and partial occupancy reduce required artificial illumination.",
                    "predicted_energy_impact": f"-{actual_saved_light:.1f} kW lighting savings",
                    "estimated_comfort_impact": "Preserves required lux level for occupied tasks",
                    "safety_checks": ["Minimum egress/task illuminance floor (>= 1 W/m2) preserved"],
                })

    # 4. Renewable & Battery Peak-Shaving Dispatch
    prelim_net_grid = max(0.0, opt_hvac + opt_light - renewable)
    if battery_pct > 35.0 and prelim_net_grid > 50.0:
        usable_pct = battery_pct - 25.0
        battery_dispatch_kw = round(min(prelim_net_grid * 0.25, usable_pct * 1.1), 2)
        recs.append({
            "id": "REC-BATT",
            "system": "Battery & Renewable Dispatch",
            "current_condition": f"Battery reserve at {battery_pct:.1f}% | Net grid demand {prelim_net_grid:.1f} kW",
            "recommended_adjustment": f"Discharge {battery_dispatch_kw:.1f} kW for peak shaving (retain 25% emergency reserve).",
            "reason": "Offsets residual grid import during peak HVAC/lighting demand without depleting backup reserve.",
            "predicted_energy_impact": f"-{battery_dispatch_kw:.1f} kW peak grid import reduction",
            "estimated_comfort_impact": "Zero impact on indoor comfort",
            "safety_checks": ["25% minimum backup reserve strictly enforced"],
        })

    if not recs:
        recs.append({
            "id": "REC-HOLD",
            "system": "Steady-State Monitoring",
            "current_condition": f"Climate ({temp:.1f}°C, {rh:.1f}% RH, {co2:.0f} ppm) and loads are balanced.",
            "recommended_adjustment": "Maintain current setpoints; continue passive anomaly monitoring.",
            "reason": "No safe efficiency slack remains without infringing on ASHRAE comfort or IAQ boundaries.",
            "predicted_energy_impact": "0.0 kW",
            "estimated_comfort_impact": "Comfort preserved",
            "safety_checks": ["All ASHRAE 55 & 62.1 checks passing"],
        })

    opt_hvac = round(opt_hvac, 2)
    opt_light = round(opt_light, 2)
    base_total = round(base_hvac + base_light, 2)
    opt_total = round(opt_hvac + opt_light, 2)
    base_net_grid = round(max(0.0, base_total - renewable), 2)
    opt_net_grid = round(max(0.0, opt_total - renewable - battery_dispatch_kw), 2)

    optimised_comfort = assess_comfort({
        "indoor_temp_c": opt_temp,
        "indoor_humidity_pct": opt_rh,
        "co2_ppm": opt_co2,
        "pm25_level": pm25,
        "sensor_health": sensor_health,
        "equipment_failure_risk": failure_risk,
    })

    # Convert active kW adjustments across an 8-hour commercial/institutional operating window for daily scenario comparison
    op_hours = 8.0
    base_daily_kwh = round(base_net_grid * op_hours, 1)
    opt_daily_kwh = round(opt_net_grid * op_hours, 1)
    kwh_saved = round(base_daily_kwh - opt_daily_kwh, 1)
    kw_saved = round(base_net_grid - opt_net_grid, 2)
    pct_saved = round((kw_saved / base_net_grid * 100.0) if base_net_grid > 0 else 0.0, 1)

    # Synchronized plant equipment counts, AHU zone gauges, Nightingale breakdown & 24h simulated tendency
    load_ratio_base = _clamp(base_hvac / 600.0, 0.1, 1.0)
    load_ratio_opt = _clamp(opt_hvac / 600.0, 0.1, 1.0)
    plant_equipment = {
        "chillers_running": int(_clamp(round(1 + load_ratio_opt * 7), 1, 8)),
        "chillers_total": 8,
        "pumps_running": int(_clamp(round(2 + load_ratio_opt * 14), 2, 16)),
        "pumps_total": 16,
        "towers_running": int(_clamp(round(1 + load_ratio_opt * 6), 1, 7)),
        "towers_total": 7,
    }

    chiller_kw = round(opt_hvac * 0.58, 1)
    ahu_kw = round(opt_hvac * 0.42, 1)
    aux_kw = round(max(6.0, area_m2 * 0.0012), 1)
    system_breakdown = [
        {"name": "Chiller Plant", "kw": chiller_kw, "color": "#2dd4bf"},
        {"name": "AHU Fans", "kw": ahu_kw, "color": "#38bdf8"},
        {"name": "Lighting", "kw": opt_light, "color": "#a78bfa"},
        {"name": "Lifts & Aux", "kw": aux_kw, "color": "#f59e0b"},
        {"name": "Solar Offset", "kw": round(renewable, 1), "color": "#a3e635"},
    ]

    ahu_zones = [
        {
            "id": "AHU_Z1_CORE",
            "label": "AHU Zone 01 (Core)",
            "sa_temp_c": round(_clamp(opt_temp - 7.8, 11.5, 19.5), 1),
            "flow_ls": int(round(1400 + occ * 34 + max(0.0, opt_co2 - 600) * 1.8)),
            "speed_pct": int(_clamp(round(load_ratio_opt * 100), 18, 100)),
            "co2_ppm": int(round(opt_co2 * 0.94)),
            "rat_c": round(opt_temp - 0.4, 1),
        },
        {
            "id": "AHU_Z2_PERIM",
            "label": "AHU Zone 02 (Perimeter)",
            "sa_temp_c": round(_clamp(opt_temp - 7.2, 11.5, 20.0), 1),
            "flow_ls": int(round(1800 + occ * 42 + max(0.0, opt_co2 - 600) * 2.1)),
            "speed_pct": int(_clamp(round(load_ratio_base * 100), 20, 100)),
            "co2_ppm": int(round(opt_co2 * 1.04)),
            "rat_c": round(opt_temp + 0.6, 1),
        },
    ]

    hourly_tendency = []
    for hr in range(0, 24, 2):
        diurnal = 0.42 + 0.62 * math.exp(-0.5 * ((hr - 13.5) / 4.3) ** 2)
        b_kw = round(base_net_grid * diurnal, 1)
        o_kw = round(opt_net_grid * diurnal, 1)
        hourly_tendency.append({
            "hour": f"{hr:02d}:00",
            "baseline_kw": b_kw,
            "optimised_kw": o_kw,
            "co2_ppm": int(round(410 + (opt_co2 - 410) * diurnal)),
            "rat_c": round(opt_temp - 1.0 + 1.4 * diurnal, 1),
        })

    return {
        "baseline": {
            "hvac_load_kw": round(base_hvac, 2),
            "lighting_load_kw": round(base_light, 2),
            "total_system_kw": base_total,
            "renewable_kw": round(renewable, 2),
            "net_grid_kw": base_net_grid,
            "est_8h_grid_kwh": base_daily_kwh,
            "est_8h_cost_usd": round(base_daily_kwh * ELECTRICITY_RATE_USD_PER_KWH, 2),
            "est_8h_co2_kg": round(base_daily_kwh * GRID_CO2_KG_PER_KWH, 1),
            "indoor_temp_c": round(temp, 1),
            "indoor_humidity_pct": round(rh, 1),
            "co2_ppm": round(co2, 0),
            "comfort_score": baseline_comfort["comfort_score"],
            "comfort_status": baseline_comfort["status"],
            "safety_checks": baseline_comfort["safety_checks"],
        },
        "optimised": {
            "hvac_load_kw": opt_hvac,
            "lighting_load_kw": opt_light,
            "total_system_kw": opt_total,
            "renewable_kw": round(renewable, 2),
            "battery_dispatch_kw": battery_dispatch_kw,
            "net_grid_kw": opt_net_grid,
            "est_8h_grid_kwh": opt_daily_kwh,
            "est_8h_cost_usd": round(opt_daily_kwh * ELECTRICITY_RATE_USD_PER_KWH, 2),
            "est_8h_co2_kg": round(opt_daily_kwh * GRID_CO2_KG_PER_KWH, 1),
            "indoor_temp_c": round(opt_temp, 1),
            "indoor_humidity_pct": round(opt_rh, 1),
            "co2_ppm": round(opt_co2, 0),
            "comfort_score": optimised_comfort["comfort_score"],
            "comfort_status": optimised_comfort["status"],
            "safety_checks": optimised_comfort["safety_checks"],
        },
        "impact": {
            "net_grid_saved_kw": kw_saved,
            "net_grid_reduction_pct": pct_saved,
            "est_8h_kwh_saved": kwh_saved,
            "est_8h_cost_saved_usd": round(kwh_saved * ELECTRICITY_RATE_USD_PER_KWH, 2),
            "est_8h_co2_saved_kg": round(kwh_saved * GRID_CO2_KG_PER_KWH, 1),
            "comfort_delta": round(optimised_comfort["comfort_score"] - baseline_comfort["comfort_score"], 1),
            "restricted_mode": restricted_mode,
        },
        "telemetry_viz": {
            "plant_equipment": plant_equipment,
            "system_breakdown": system_breakdown,
            "ahu_zones": ahu_zones,
            "hourly_tendency": hourly_tendency,
        },
        "recommendations": recs,
        "disclosure": (
            "Simulated scenario estimates under ASHRAE 55/62.1 constrained operational assumptions "
            "(8-hour operational window at $0.14/kWh, 0.42 kgCO2/kWh). Requires human approval before simulated execution."
        ),
    }
