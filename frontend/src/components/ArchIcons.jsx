import React from 'react'

export function EcoPulseMark({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 20V6l7-3 7 3v14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 20h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8.5 8.5h7" stroke="#F5B942" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M7.5 13h2.2l1.4-2.4 1.8 4.4 1.4-2H16.5" stroke="#B9E769" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 20v-3h4v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArchTwinIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 21h16" />
      <path d="M6 21V7l6-3 6 3v14" />
      <path d="M9 10h2M13 10h2M9 14h2M13 14h2M10 21v-3h4v3" />
    </svg>
  )
}

export function AdvisorConsoleIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="13" rx="3" />
      <path d="M8 21l3-4h2l3 4" />
      <path d="M7 10.5h3l1.5-2.5 2 5 1.5-2.5H17" />
    </svg>
  )
}

export function PortfolioGridIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="8" height="10" rx="1.5" />
      <rect x="13" y="3" width="8" height="6" rx="1.5" />
      <rect x="13" y="11" width="8" height="10" rx="1.5" />
      <rect x="3" y="15" width="8" height="6" rx="1.5" />
    </svg>
  )
}

export function FaultPulseIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l9 16H3L12 3z" />
      <path d="M12 9v4" />
      <circle cx="12" cy="16" r="0.8" fill={color} />
    </svg>
  )
}

export function ForecastCurveIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="M6 15c2.5-4 4.5-6 7-3s4.5 1 6-5" />
      <circle cx="13" cy="12" r="1.5" fill={color} />
    </svg>
  )
}

export function ChillerRotorIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 10c0-3 2.5-5 4.5-4.5S15 10.5 12 10z" />
      <path d="M14 12c3 0 5 2.5 4.5 4.5S13.5 15 14 12z" />
      <path d="M12 14c0 3-2.5 5-4.5 4.5S9 13.5 12 14z" />
      <path d="M10 12c-3 0-5-2.5-4.5-4.5S10.5 9 10 12z" />
    </svg>
  )
}

export function ComfortLeafSealIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
      <path d="M9 12.5c2.5 0 4.5-2 5-4.5 1.5 2.5 1.5 5.5-.5 7.5-1.5 1.5-3.5 1.5-4.5 0" />
    </svg>
  )
}

export function SlidersArchIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
      <circle cx="9" cy="7" r="2.2" fill="var(--surface-solid, #1c1e20)" />
      <circle cx="15" cy="12" r="2.2" fill="var(--surface-solid, #1c1e20)" />
      <circle cx="11" cy="17" r="2.2" fill="var(--surface-solid, #1c1e20)" />
    </svg>
  )
}
