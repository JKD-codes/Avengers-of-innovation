import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight, Moon, Sun } from 'lucide-react'
import ThreeBuildingTwin from './ThreeBuildingTwin.jsx'
import { AdvisorConsoleIcon, ForecastCurveIcon } from './ArchIcons.jsx'

const PHRASES = [
  'without sacrificing comfort.',
  'with human-approved control.',
  'from your existing building data.',
]

export default function LandingView({ simParams, simResult, onEnter, theme = 'dark', onToggleTheme }) {
  const heroRef = useRef(null)
  const [typedText, setTypedText] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.reveal-word', { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.72, ease: 'power3.out' })
      gsap.fromTo('.hero-fade', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, delay: 0.25, ease: 'power2.out' })
      gsap.fromTo('.hero-model-card', { scale: 0.96, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power3.out' })
      gsap.to('.type-cursor', { opacity: 0, duration: 0.48, repeat: -1, yoyo: true, ease: 'steps(1)' })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  // True character-by-character typewriter + delete loop
  useEffect(() => {
    const target = PHRASES[phraseIdx]
    const speed = isDeleting ? 28 : 48
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < target.length) {
          setTypedText(target.slice(0, typedText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 1700)
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(target.slice(0, typedText.length - 1))
        } else {
          setIsDeleting(false)
          setPhraseIdx((idx) => (idx + 1) % PHRASES.length)
        }
      }
    }, speed)
    return () => clearTimeout(timer)
  }, [typedText, isDeleting, phraseIdx])

  const launch = (tab = 'simulator') => {
    gsap.to(heroRef.current, {
      opacity: 0,
      y: -14,
      duration: 0.32,
      ease: 'power2.in',
      onComplete: () => onEnter(tab),
    })
  }

  return (
    <div
      ref={heroRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '24px 24px 36px',
        maxWidth: 1460,
        margin: '0 auto',
      }}
    >
      {onToggleTheme && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <div className="brand-emblem">
              <img src="/brand-logo.jpg" alt="Alveo logo" className="brand-logo-img" />
            </div>
            <span className="brand-name" style={{ fontSize: 17 }}>Alveo Agent</span>
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`}
          >
            <span className="theme-toggle-icon">
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </span>
            <span>{theme === 'dark' ? 'Warm Light' : 'Graphite Dark'}</span>
          </button>
        </div>
      )}
      <div className="grid-2" style={{ alignItems: 'center', gap: 36 }}>
        <div>
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(38px, 4.8vw, 60px)',
              lineHeight: 1.06,
              margin: '0 0 18px',
              fontWeight: 800,
              color: 'var(--text-main)',
            }}
          >
            <span className="line-mask">
              <span className="reveal-word" style={{ display: 'inline-block' }}>
                Cut building energy waste,
              </span>
            </span>
            <span style={{ display: 'block', minHeight: '2.16em', color: 'var(--accent-text)' }}>
              {typedText}
              <span
                className="type-cursor"
                style={{
                  display: 'inline-block',
                  width: 3,
                  height: '0.86em',
                  marginLeft: 5,
                  verticalAlign: '-0.06em',
                  background: 'var(--secondary-text)',
                }}
              />
            </span>
          </h1>

          <p className="hero-fade" style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--text-muted)', maxWidth: 540, margin: '0 0 28px' }}>
            Explore an interactive 3D cutaway of your building&rsquo;s HVAC chillers, office rooms, thermal heat zones, lighting, and rooftop solar — paired with safe optimisation awaiting your approval.
          </p>

          <div className="hero-fade" style={{ display: 'flex', gap: 11, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" style={{ padding: '13px 24px', fontSize: 14.5 }} onClick={() => launch('simulator')}>
              Launch 3D Building Twin <ArrowRight size={16} />
            </button>
            <button type="button" className="btn" style={{ padding: '13px 18px', fontSize: 13.5 }} onClick={() => launch('agent')}>
              <AdvisorConsoleIcon size={15} /> Facility Advisor
            </button>
            <button type="button" className="btn" style={{ padding: '13px 18px', fontSize: 13.5 }} onClick={() => launch('predictive')}>
              <ForecastCurveIcon size={15} /> Forecast Models
            </button>
          </div>
        </div>

        <div className="hero-model-card">
          <div className="bms-card" style={{ padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="font-mono" style={{ fontSize: 11.5, color: 'var(--accent-text)', fontWeight: 600 }}>
                3D ARCHITECTURAL TWIN // {simParams.building_id}
              </span>
              <span className="badge badge-sage">Orbit · Zoom Inside Floors</span>
            </div>
            <ThreeBuildingTwin
              buildingMeta={simParams}
              baseline={simResult.baseline}
              optimised={simResult.optimised}
              occupancyPct={simParams.occupancy_rate_pct}
              theme={theme}
              compact
            />
          </div>
        </div>
      </div>
    </div>
  )
}
