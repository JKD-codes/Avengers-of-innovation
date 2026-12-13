import React, { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Search } from 'lucide-react'

export function BuildingSelect({ options, selectedId, onSelect }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const wrapRef = useRef(null)

  useEffect(() => {
    const close = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const current = options.find((b) => b.building_id === selectedId)
  const filtered = options.filter((b) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      b.building_id.toLowerCase().includes(q) ||
      b.building_type.toLowerCase().includes(q) ||
      (b.primary_issue || '').toLowerCase().includes(q)
    )
  })

  return (
    <div ref={wrapRef} style={{ position: 'relative', minWidth: 205 }}>
      <button
        type="button"
        className="custom-select-trigger"
        onClick={() => setOpen((o) => !o)}
      >
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-main)' }} className="font-mono">
            {selectedId || 'Select Building'}
          </div>
          <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
            {current ? `${current.building_type} · Risk ${current.risk_score}` : 'Custom Selection'}
          </div>
        </div>
        <ChevronDown
          size={15}
          style={{
            color: 'var(--sky)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.18s ease',
          }}
        />
      </button>

      {open && (
        <div className="custom-select-menu">
          <div className="custom-select-search">
            <Search size={13} color="var(--text-muted)" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID, type, or issue..."
              autoFocus
            />
          </div>
          <div style={{ maxHeight: 270, overflowY: 'auto' }}>
            {filtered.map((b) => {
              const active = b.building_id === selectedId
              return (
                <button
                  key={b.building_id}
                  type="button"
                  className={`custom-select-option ${active ? 'active' : ''}`}
                  onClick={() => {
                    onSelect(b.building_id)
                    setOpen(false)
                    setQuery('')
                  }}
                >
                  <div>
                    <div className="font-mono" style={{ fontWeight: 700, fontSize: 12 }}>
                      {b.building_id}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      {b.building_type} · {b.primary_issue}
                    </div>
                  </div>
                  <span className="badge badge-coral font-mono">{b.risk_score}</span>
                </button>
              )
            })}
            {filtered.length === 0 && (
              <div style={{ padding: 12, fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
                No matching buildings in quick list — use EDA &amp; Faults tab to search all 9,400.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export function TactileSlider({ label, value, min, max, step, unit, statusHint, onChange }) {
  const pct = Math.max(0, Math.min(100, ((Number(value) - min) / (max - min || 1)) * 100))

  return (
    <div className="tactile-slider">
      <div className="tactile-slider-head">
        <div>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-main)' }}>{label}</span>
          {statusHint && (
            <span style={{ fontSize: 10.5, color: 'var(--text-muted)', marginLeft: 6 }}>· {statusHint}</span>
          )}
        </div>
        <span className="tactile-val font-mono">
          {value}
          {unit}
        </span>
      </div>
      <div className="tactile-track-wrap">
        <div className="tactile-track-bg" />
        <div className="tactile-track-fill" style={{ width: `${pct}%` }} />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  )
}

export function FilterSelect({ options, value, onChange }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    const close = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const normalize = (o) => (typeof o === 'string' ? { value: o, label: o.replace('_', ' ') } : o)
  const items = options.map(normalize)
  const activeItem = items.find((i) => i.value === value) || items[0]

  return (
    <div ref={wrapRef} className="filter-select-wrap">
      <button
        type="button"
        className="filter-select-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{activeItem?.label}</span>
        <ChevronDown
          size={14}
          style={{
            color: 'var(--accent-text)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.18s ease',
          }}
        />
      </button>

      {open && (
        <div className="filter-select-menu" role="listbox">
          {items.map((opt) => {
            const active = opt.value === value
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                className={`filter-select-option ${active ? 'active' : ''}`}
                onClick={() => {
                  onChange(opt.value)
                  setOpen(false)
                }}
              >
                <span>{opt.label}</span>
                {active && <Check size={13} />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
