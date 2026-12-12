import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const ROSE_PALETTE = [
  'var(--accent-text)',
  'var(--secondary-text)',
  'var(--coral-text)',
  'var(--text-muted)',
  'var(--accent)',
]

export function SemiCircleGauge({ label, value, min = 0, max = 100, unit = '', accent = 'var(--accent-text)' }) {
  const arcRef = useRef(null)
  const pct = Math.max(0, Math.min(1, (Number(value) - min) / (max - min || 1)))
  const radius = 34
  const circumference = Math.PI * radius

  useEffect(() => {
    if (arcRef.current) {
      gsap.to(arcRef.current, { strokeDashoffset: circumference * (1 - pct), duration: 0.7, ease: 'power3.out' })
    }
  }, [pct, circumference])

  return (
    <div style={{ textAlign: 'center', flex: 1, minWidth: 84 }}>
      <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 2 }}>{label}</div>
      <svg viewBox="0 0 92 58" style={{ width: '100%', maxWidth: 96, height: 'auto' }}>
        <path d="M 12 46 A 34 34 0 0 1 80 46" fill="none" stroke="var(--border)" strokeWidth="8" strokeLinecap="round" />
        <path
          ref={arcRef}
          d="M 12 46 A 34 34 0 0 1 80 46"
          fill="none"
          stroke={accent}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        />
        <text x="46" y="42" textAnchor="middle" fill="var(--text-main)" fontSize="11.5" fontWeight="700" className="font-mono">
          {value}
          {unit}
        </text>
      </svg>
    </div>
  )
}

export function NightingaleRoseChart({ items }) {
  if (!items || !items.length) return null
  const cx = 112
  const cy = 90
  const maxVal = Math.max(...items.map((d) => Number(d.kw) || 0), 1)
  const innerR = 18
  const maxR = 66
  const sliceAngle = (2 * Math.PI) / items.length
  const polar = (r, ang) => [cx + r * Math.cos(ang), cy + r * Math.sin(ang)]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <svg viewBox="0 0 224 180" style={{ width: '100%', maxHeight: 168 }}>
        {[0.35, 0.68, 1.0].map((t, i) => (
          <circle key={i} cx={cx} cy={cy} r={innerR + (maxR - innerR) * t} fill="none" stroke="var(--border)" strokeDasharray="3 3" />
        ))}
        {items.map((item, idx) => {
          const col = ROSE_PALETTE[idx % ROSE_PALETTE.length]
          const r = innerR + Math.max(0.14, Number(item.kw) / maxVal) * (maxR - innerR)
          const a0 = idx * sliceAngle - Math.PI / 2 + 0.05
          const a1 = (idx + 1) * sliceAngle - Math.PI / 2 - 0.05
          const [x0, y0] = polar(innerR, a0)
          const [x1, y1] = polar(r, a0)
          const [x2, y2] = polar(r, a1)
          const [x3, y3] = polar(innerR, a1)
          const d = `M ${x0} ${y0} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 0 0 ${x0} ${y0} Z`
          return <path key={idx} d={d} fill={col} fillOpacity="0.88" stroke="var(--surface-solid)" strokeWidth="1.2" />
        })}
        <circle cx={cx} cy={cy} r={innerR - 2} fill="var(--surface-solid)" stroke="var(--border-strong)" />
      </svg>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px 12px', justifyContent: 'center', fontSize: 11 }}>
        {items.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)' }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: ROSE_PALETTE[i % ROSE_PALETTE.length] }} />
            {item.name}: <strong className="font-mono" style={{ color: 'var(--text-main)' }}>{item.kw} kW</strong>
          </span>
        ))}
      </div>
    </div>
  )
}

export function LoadTendencyChart({ data }) {
  if (!data || !data.length) return null
  const width = 320
  const height = 148
  const pad = { top: 14, right: 12, bottom: 24, left: 36 }
  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom

  const maxV = Math.max(...data.flatMap((d) => [d.baseline_kw, d.optimised_kw]), 10) * 1.12
  const xStep = innerW / data.length
  const yOf = (v) => pad.top + innerH - (v / maxV) * innerH
  const optPts = data.map((d, i) => `${(pad.left + (i + 0.5) * xStep).toFixed(1)},${yOf(d.optimised_kw).toFixed(1)}`).join(' ')

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto' }}>
        {[0.25, 0.6, 1.0].map((t, i) => {
          const y = pad.top + innerH * (1 - t)
          return (
            <g key={i}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="var(--border)" strokeDasharray="3 3" />
              <text x={pad.left - 5} y={y + 3} textAnchor="end" fill="var(--text-muted)" fontSize="8.5" className="font-mono">
                {Math.round(maxV * t)}
              </text>
            </g>
          )
        })}
        {data.map((d, i) => {
          const x = pad.left + i * xStep + xStep * 0.22
          const barW = Math.max(6, xStep * 0.52)
          const y = yOf(d.baseline_kw)
          return (
            <g key={i}>
              <rect x={x} y={y} width={barW} height={Math.max(2, pad.top + innerH - y)} rx="2" fill="var(--accent-text)" fillOpacity="0.45" />
              {i % 2 === 0 && (
                <text x={x + barW / 2} y={height - 7} textAnchor="middle" fill="var(--text-muted)" fontSize="8" className="font-mono">
                  {d.hour.slice(0, 2)}h
                </text>
              )}
            </g>
          )
        })}
        <polyline fill="none" stroke="var(--secondary-text)" strokeWidth="2.3" points={optPts} />
        {data.map((d, i) => (
          <circle key={i} cx={pad.left + (i + 0.5) * xStep} cy={yOf(d.optimised_kw)} r="2.7" fill="var(--secondary-text)" />
        ))}
      </svg>
      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', fontSize: 10.5, color: 'var(--text-muted)' }}>
        <span><span style={{ color: 'var(--accent-text)' }}>■</span> Before Fix</span>
        <span><span style={{ color: 'var(--secondary-text)' }}>●</span> After EcoPulse</span>
      </div>
    </div>
  )
}

export function DualZoneSparkChart({ data }) {
  if (!data || !data.length) return null
  const width = 300
  const height = 104
  const pad = { top: 10, right: 10, bottom: 18, left: 28 }
  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom

  const xOf = (i) => pad.left + (i / Math.max(1, data.length - 1)) * innerW
  const co2Vals = data.map((d) => d.co2_ppm)
  const cMin = Math.min(...co2Vals, 400) * 0.92
  const cMax = Math.max(...co2Vals, 1000) * 1.05
  const yCo2 = (v) => pad.top + innerH - ((v - cMin) / (cMax - cMin || 1)) * innerH

  const ratVals = data.map((d) => d.rat_c)
  const rMin = Math.min(...ratVals, 19) - 1
  const rMax = Math.max(...ratVals, 27) + 1
  const yRat = (v) => pad.top + innerH - ((v - rMin) / (rMax - rMin || 1)) * innerH

  const co2Pts = data.map((d, i) => `${xOf(i).toFixed(1)},${yCo2(d.co2_ppm).toFixed(1)}`).join(' ')
  const ratPts = data.map((d, i) => `${xOf(i).toFixed(1)},${yRat(d.rat_c).toFixed(1)}`).join(' ')

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto' }}>
      <line x1={pad.left} y1={pad.top + innerH / 2} x2={width - pad.right} y2={pad.top + innerH / 2} stroke="var(--border)" strokeDasharray="3 3" />
      <polyline fill="none" stroke="var(--accent-text)" strokeWidth="2" points={co2Pts} />
      <polyline fill="none" stroke="var(--coral-text)" strokeWidth="2" points={ratPts} />
      <text x={pad.left} y={height - 4} fill="var(--accent-text)" fontSize="8.5" fontWeight="600" className="font-mono">● Air CO2 (ppm)</text>
      <text x={pad.left + 98} y={height - 4} fill="var(--coral-text)" fontSize="8.5" fontWeight="600" className="font-mono">● Room Temp (°C)</text>
    </svg>
  )
}

export function HBarChart({ items, labelKey, valueKey, maxVal, color = 'var(--accent-text)', suffix = '' }) {
  if (!items || !items.length) return null
  const top = maxVal || Math.max(...items.map((d) => Number(d[valueKey]) || 0), 1)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((item, i) => {
        const val = Number(item[valueKey]) || 0
        const pct = Math.max(2, Math.min(100, (val / top) * 100))
        return (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 4 }}>
              <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{item[labelKey]}</span>
              <strong className="font-mono" style={{ color: 'var(--accent-text)' }}>
                {val.toFixed ? val.toFixed(val >= 10 ? 1 : 3) : val}
                {suffix}
              </strong>
            </div>
            <div style={{ height: 8, background: 'var(--surface-inset)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 99, transition: 'background-color 0.35s ease' }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function ActualVsPredChart({ data, actualKey, predKey, title, unit = 'kW' }) {
  if (!data || data.length < 2) return null
  const width = 620
  const height = 210
  const pad = { top: 20, right: 18, bottom: 32, left: 48 }
  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom

  const vals = data.flatMap((d) => [Number(d[actualKey]), Number(d[predKey])])
  const minV = Math.min(...vals) * 0.92
  const maxV = Math.max(...vals) * 1.05 || 1

  const xOf = (idx) => pad.left + (idx / Math.max(1, data.length - 1)) * innerW
  const yOf = (v) => pad.top + innerH - ((v - minV) / (maxV - minV)) * innerH

  const actualPts = data.map((d, i) => `${xOf(i).toFixed(1)},${yOf(Number(d[actualKey])).toFixed(1)}`).join(' ')
  const predPts = data.map((d, i) => `${xOf(i).toFixed(1)},${yOf(Number(d[predKey])).toFixed(1)}`).join(' ')

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-main)' }}>{title}</span>
        <div style={{ display: 'flex', gap: 14, fontSize: 11.5 }}>
          <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>● Actual ({unit})</span>
          <span style={{ color: 'var(--secondary-text)', fontWeight: 600 }}>● Forecast ({unit})</span>
        </div>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{
          width: '100%',
          height: 'auto',
          background: 'var(--surface-inset)',
          borderRadius: 10,
          border: '1px solid var(--border)',
          transition: 'background-color 0.38s ease, border-color 0.32s ease',
        }}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
          const y = pad.top + innerH * (1 - t)
          const label = Math.round(minV + (maxV - minV) * t)
          return (
            <g key={idx}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="var(--border)" strokeDasharray="3 3" />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fill="var(--text-muted)" fontSize="10" className="font-mono">
                {label}
              </text>
            </g>
          )
        })}
        <polyline fill="none" stroke="var(--accent-text)" strokeWidth="2.4" points={actualPts} />
        <polyline fill="none" stroke="var(--secondary-text)" strokeWidth="2.4" strokeDasharray="5 3" points={predPts} />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={xOf(i)} cy={yOf(Number(d[actualKey]))} r="3.2" fill="var(--accent-text)" />
            <circle cx={xOf(i)} cy={yOf(Number(d[predKey]))} r="3.2" fill="var(--secondary-text)" />
            {i % 2 === 0 && (
              <text x={xOf(i)} y={height - 10} textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" className="font-mono">
                {String(d.Timestamp).slice(11, 16)}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  )
}
