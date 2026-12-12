import React, { useState } from 'react'
import { Sun, Wind, Zap, ShieldCheck, AlertTriangle } from 'lucide-react'

function getThermalColor(tempC) {
  if (tempC < 21.5) return { fill: 'rgba(56, 189, 248, 0.24)', stroke: '#38bdf8', label: 'Over-Cooled' }
  if (tempC <= 25.0) return { fill: 'rgba(16, 185, 129, 0.22)', stroke: '#10b981', label: 'ASHRAE Comfort' }
  return { fill: 'rgba(244, 63, 94, 0.24)', stroke: '#f43f5e', label: 'Thermal Stress' }
}

export default function BuildingArchitectViz({
  buildingMeta,
  baseline,
  optimised,
  occupancyPct,
  daylightPct,
  batteryPct,
  sensorHealth,
}) {
  const [viewMode, setViewMode] = useState('optimised')
  const active = viewMode === 'optimised' && optimised ? optimised : baseline

  if (!active) return null

  const thermal = getThermalColor(active.indoor_temp_c)
  const floorsCount = Math.max(2, Number(buildingMeta?.number_of_floors || 10))
  const tierCount = 5
  const hvacRatio = Math.min(1, active.hvac_load_kw / 600)
  const lightRatio = Math.min(1, active.lighting_load_kw / 250)
  const solarRatio = Math.min(1, (active.renewable_kw || 0) / 500)
  const co2High = active.co2_ppm > 1000
  const occDotsPerFloor = Math.max(1, Math.round((occupancyPct / 100) * 6))
  const batteryDispatch = active.battery_dispatch_kw || 0

  return (
    <div className="card" style={{ padding: 16 }}>
      <div className="card-header" style={{ marginBottom: 10 }}>
        <div>
          <div className="card-title">
            Architectural Zone & Energy Twin — {buildingMeta?.building_id || 'Custom Scenario'}
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 2 }}>
            {buildingMeta?.building_type || 'Commercial'} · {floorsCount} Floors ·{' '}
            {Math.round(buildingMeta?.floor_area_m2 || 15000).toLocaleString()} m² ·{' '}
            <span style={{ color: thermal.stroke }}>{thermal.label}</span>
          </div>
        </div>
        {optimised && (
          <div className="pill-toggle">
            <button
              className={viewMode === 'baseline' ? 'active' : ''}
              onClick={() => setViewMode('baseline')}
            >
              Baseline
            </button>
            <button
              className={viewMode === 'optimised' ? 'active' : ''}
              onClick={() => setViewMode('optimised')}
            >
              Optimised Preview
            </button>
          </div>
        )}
      </div>

      {/* Live SVG Architectural Cross-Section */}
      <svg
        viewBox="0 0 680 355"
        style={{
          width: '100%',
          height: 'auto',
          background: 'linear-gradient(180deg, #09131c 0%, #0b1924 78%, #071017 100%)',
          borderRadius: 12,
          border: '1px solid var(--border)',
        }}
      >
        <defs>
          <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.38 * (daylightPct / 100)} />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ambient Sun + Daylight Beams entering right perimeter glazing */}
        <circle cx="622" cy="44" r="20" fill="#fbbf24" opacity={0.2 + 0.7 * (daylightPct / 100)} />
        <polygon points="605,52 465,120 465,305 630,305" fill="url(#sunBeam)" />
        <text x="546" y="34" fill="#fcd34d" fontSize="10.5" fontWeight="600">
          Daylight {Math.round(daylightPct)}%
        </text>

        {/* Ground Line */}
        <line x1="20" y1="312" x2="660" y2="312" stroke="#284257" strokeWidth="2" />

        {/* Rooftop Solar PV Array */}
        <g transform="translate(155, 28)">
          <polygon
            points="0,34 150,34 170,12 20,12"
            fill={solarRatio > 0.05 ? '#064e3b' : '#132330'}
            stroke="#10b981"
            strokeWidth="1.5"
          />
          <line x1="55" y1="12" x2="40" y2="34" stroke="#34d399" strokeOpacity="0.45" />
          <line x1="110" y1="12" x2="95" y2="34" stroke="#34d399" strokeOpacity="0.45" />
          <text x="18" y="8" fill="#6ee7b7" fontSize="10.5" fontWeight="600">
            Solar PV: {active.renewable_kw.toFixed(0)} kW
          </text>
        </g>

        {/* Rooftop HVAC AHU / Chiller Plant */}
        <g transform="translate(360, 26)">
          <rect
            x="0"
            y="8"
            width="104"
            height="34"
            rx="5"
            fill="#112230"
            stroke={hvacRatio > 0.65 ? '#f59e0b' : '#22d3ee'}
            strokeWidth="1.6"
          />
          <circle cx="22" cy="25" r="9" fill="none" stroke="#22d3ee" strokeWidth="1.6" strokeDasharray="4 2" />
          <text x="38" y="23" fill="#e2e8f0" fontSize="10" fontWeight="700">
            AHU/HVAC
          </text>
          <text x="38" y="35" fill="#22d3ee" fontSize="10.5" fontWeight="700">
            {active.hvac_load_kw.toFixed(0)} kW
          </text>
        </g>

        {/* Vertical Mechanical Core Duct */}
        <rect x="132" y="68" width="22" height="244" rx="3" fill="#0f202c" stroke="#264055" />
        <line
          x1="143"
          y1="74"
          x2="143"
          y2="306"
          stroke={co2High ? '#f43f5e' : '#22d3ee'}
          strokeWidth={2 + hvacRatio * 3.5}
          strokeDasharray="6 4"
        />

        {/* Building Main Structural Shell */}
        <rect
          x="154"
          y="68"
          width="318"
          height="244"
          rx="4"
          fill="#0c1822"
          stroke="#2d495f"
          strokeWidth="2"
        />

        {/* Stacked Architectural Floor Zones */}
        {Array.from({ length: tierCount }).map((_, idx) => {
          const y = 76 + idx * 46
          const floorEnd = Math.max(1, Math.round(((tierCount - idx) / tierCount) * floorsCount))
          const floorStart = Math.max(1, Math.round(((tierCount - idx - 1) / tierCount) * floorsCount) + 1)
          const zoneLabel = floorStart === floorEnd ? `F${floorEnd}` : `F${floorStart}–${floorEnd}`

          return (
            <g key={idx}>
              {/* Zone Thermal Tint */}
              <rect
                x="162"
                y={y}
                width="302"
                height="39"
                rx="4"
                fill={thermal.fill}
                stroke={thermal.stroke}
                strokeOpacity="0.65"
                strokeWidth="1.2"
              />
              {/* Lighting Strip */}
              <rect
                x="170"
                y={y + 3}
                width="286"
                height="3.5"
                rx="2"
                fill="#fde047"
                opacity={0.15 + 0.78 * lightRatio}
              />
              {/* Zone Label */}
              <text x="172" y={y + 24} fill="#cbd5e1" fontSize="10.5" fontWeight="700">
                {zoneLabel}
              </text>
              {/* Occupancy Indicators */}
              {Array.from({ length: 6 }).map((__, dIdx) => (
                <circle
                  key={dIdx}
                  cx={224 + dIdx * 20}
                  cy={y + 21}
                  r="4.5"
                  fill={dIdx < occDotsPerFloor ? '#38bdf8' : '#1e3142'}
                />
              ))}
              {/* Right Telemetry Badge per Zone */}
              <text x="364" y={y + 24} fill="#e2e8f0" fontSize="10" fontWeight="600">
                {active.indoor_temp_c.toFixed(1)}°C · {Math.round(active.co2_ppm)} ppm
              </text>
            </g>
          )
        })}

        {/* Left Side: Battery Storage & Grid Meter */}
        <g transform="translate(22, 118)">
          <rect x="0" y="0" width="96" height="86" rx="8" fill="#0f1e29" stroke="#243c4f" />
          <text x="10" y="19" fill="#94a3b8" fontSize="10" fontWeight="700">
            BATTERY ESS
          </text>
          <rect x="10" y="28" width="76" height="14" rx="4" fill="#071017" stroke="#2c4960" />
          <rect
            x="12"
            y="30"
            width={Math.max(4, (batteryPct / 100) * 72)}
            height="10"
            rx="3"
            fill={batteryDispatch > 0 ? '#10b981' : '#38bdf8'}
          />
          <text x="10" y="58" fill="#e2e8f0" fontSize="11" fontWeight="700">
            {Math.round(batteryPct)}% SOC
          </text>
          <text x="10" y="74" fill={batteryDispatch > 0 ? '#6ee7b7' : '#8ea6b8'} fontSize="10">
            {batteryDispatch > 0 ? `-${batteryDispatch.toFixed(0)} kW Peak Shave` : 'Standby Reserve'}
          </text>
        </g>

        <g transform="translate(22, 222)">
          <rect x="0" y="0" width="96" height="78" rx="8" fill="#0f1e29" stroke="#243c4f" />
          <text x="10" y="19" fill="#94a3b8" fontSize="10" fontWeight="700">
            NET GRID DRAW
          </text>
          <text x="10" y="45" fill="#f8fafc" fontSize="16" fontWeight="800">
            {active.net_grid_kw.toFixed(0)} kW
          </text>
          <text x="10" y="64" fill="#94a3b8" fontSize="10">
            Light: {active.lighting_load_kw.toFixed(0)} kW
          </text>
        </g>

        {/* Right Side: ASHRAE Comfort & Sensor Health Panel */}
        <g transform="translate(492, 118)">
          <rect x="0" y="0" width="166" height="182" rx="8" fill="#0f1e29" stroke="#243c4f" />
          <text x="12" y="22" fill="#94a3b8" fontSize="10" fontWeight="700">
            LIVE ZONE STATUS
          </text>
          <text x="12" y="47" fill={active.comfort_score >= 75 ? '#10b981' : '#f59e0b'} fontSize="22" fontWeight="800">
            {active.comfort_score}/100
          </text>
          <text x="12" y="63" fill="#cbd5e1" fontSize="10.5">
            Comfort ({active.comfort_status})
          </text>
          <line x1="12" y1="74" x2="154" y2="74" stroke="#1e3142" />
          <text x="12" y="93" fill="#cbd5e1" fontSize="10.5">
            Occupancy: {Math.round(occupancyPct)}%
          </text>
          <text x="12" y="112" fill="#cbd5e1" fontSize="10.5">
            Humidity: {active.indoor_humidity_pct.toFixed(1)}% RH
          </text>
          <text x="12" y="131" fill={co2High ? '#fda4af' : '#cbd5e1'} fontSize="10.5">
            CO2: {Math.round(active.co2_ppm)} ppm {co2High ? '(!)' : '(OK)'}
          </text>
          <text x="12" y="150" fill={sensorHealth < 58 ? '#fcd34d' : '#cbd5e1'} fontSize="10.5">
            Sensor Health: {Math.round(sensorHealth)}%
          </text>
          <text x="12" y="169" fill="#6ee7b7" fontSize="10.5" fontWeight="600">
            Est 8h: {active.est_8h_grid_kwh.toFixed(0)} kWh
          </text>
        </g>
      </svg>

      {/* Guardrail Strip Below Diagram */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
        <span className={`badge ${active.safety_checks?.thermal_band_ok ? 'badge-ok' : 'badge-warn'}`}>
          {active.safety_checks?.thermal_band_ok ? <ShieldCheck size={12} /> : <AlertTriangle size={12} />}
          ASHRAE 55 Temp (21.5–25°C)
        </span>
        <span className={`badge ${active.safety_checks?.co2_safe_ok ? 'badge-ok' : 'badge-warn'}`}>
          {active.safety_checks?.co2_safe_ok ? <Wind size={12} /> : <AlertTriangle size={12} />}
          ASHRAE 62.1 CO2 (&lt;=1000 ppm)
        </span>
        <span className="badge badge-real">
          <Sun size={12} /> Daylight Harvest Aware
        </span>
        <span className="badge badge-sim">
          <Zap size={12} /> {viewMode === 'optimised' ? 'Simulated Optimised State' : 'Current Telemetry Baseline'}
        </span>
      </div>
    </div>
  )
}
