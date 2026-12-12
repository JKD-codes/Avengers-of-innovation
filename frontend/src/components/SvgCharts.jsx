import React from 'react'

export function HBarChart({ items, labelKey, valueKey, maxVal, color = '#10b981', suffix = '' }) {
  if (!items || !items.length) return null
  const top = maxVal || Math.max(...items.map((d) => Number(d[valueKey]) || 0), 1)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
      {items.map((item, i) => {
        const val = Number(item[valueKey]) || 0
        const pct = Math.max(2, Math.min(100, (val / top) * 100))
        return (
          <div key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
              <span style={{ color: '#cbd5e1' }}>{item[labelKey]}</span>
              <strong style={{ color: '#f8fafc' }}>
                {val.toFixed ? val.toFixed(val >= 10 ? 1 : 3) : val}
                {suffix}
              </strong>
            </div>
            <div style={{ height: 8, background: '#091118', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 99 }} />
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
        <span style={{ fontSize: 13, fontWeight: 600 }}>{title}</span>
        <div style={{ display: 'flex', gap: 14, fontSize: 11.5 }}>
          <span style={{ color: '#38bdf8' }}>● Actual ({unit})</span>
          <span style={{ color: '#10b981' }}>● Predicted ({unit})</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', background: '#091118', borderRadius: 10, border: '1px solid var(--border)' }}>
        {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
          const y = pad.top + innerH * (1 - t)
          const label = Math.round(minV + (maxV - minV) * t)
          return (
            <g key={idx}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#1a2c3b" strokeDasharray="3 3" />
              <text x={pad.left - 8} y={y + 4} textAnchor="end" fill="#7c94a8" fontSize="10">
                {label}
              </text>
            </g>
          )
        })}
        <polyline fill="none" stroke="#38bdf8" strokeWidth="2.4" points={actualPts} />
        <polyline fill="none" stroke="#10b981" strokeWidth="2.4" strokeDasharray="5 3" points={predPts} />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={xOf(i)} cy={yOf(Number(d[actualKey]))} r="3.2" fill="#38bdf8" />
            <circle cx={xOf(i)} cy={yOf(Number(d[predKey]))} r="3.2" fill="#10b981" />
            {i % 2 === 0 && (
              <text x={xOf(i)} y={height - 10} textAnchor="middle" fill="#7c94a8" fontSize="9.5">
                {String(d.Timestamp).slice(11, 16)}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  )
}
