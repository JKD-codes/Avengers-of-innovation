import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const BOOT_LINES = [
  '01 // LOADING 9,400 SUPPLIED BUILDING PROFILES',
  '02 // FITTING WASTE & ANOMALY SCREENING ENGINE',
  '03 // COMPILING HOURLY ENERGY FORECAST BASELINES',
  '04 // LOCKING COMFORT & FRESH-AIR SAFETY LIMITS',
  '05 // RENDERING 3D ARCHITECTURAL GLASS TWIN',
]

export default function BootSequence({ onComplete }) {
  const rootRef = useRef(null)
  const barRef = useRef(null)
  const countRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(rootRef.current, {
            yPercent: -100,
            duration: 0.52,
            ease: 'power3.inOut',
            onComplete,
          })
        },
      })

      const counter = { val: 0 }
      tl.fromTo(
        '.boot-col',
        { scaleY: 0, transformOrigin: 'bottom center' },
        { scaleY: 1, duration: 0.5, stagger: 0.05, ease: 'expo.out' }
      )
        .fromTo('.boot-headline', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, '-=0.35')
        .fromTo('.boot-line', { x: -12, opacity: 0 }, { x: 0, opacity: 1, duration: 0.22, stagger: 0.12, ease: 'power2.out' }, '-=0.25')
        .to(barRef.current, { width: '100%', duration: 1.05, ease: 'power2.inOut' }, 0.2)
        .to(
          counter,
          {
            val: 100,
            duration: 1.05,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = `${Math.round(counter.val)}%`
            },
          },
          0.2
        )
    }, rootRef)
    return () => ctx.revert()
  }, [onComplete])

  return (
    <div ref={rootRef} className="boot-overlay">
      <div className="boot-grid-bg" />
      <div style={{ position: 'relative', maxWidth: 560, width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 52, marginBottom: 22 }}>
          {[28, 46, 54, 42, 30, 48, 36].map((h, i) => (
            <div
              key={i}
              className="boot-col"
              style={{
                width: 8,
                height: h,
                borderRadius: 3,
                background: i === 2 ? 'var(--coral)' : i % 2 === 0 ? 'var(--accent)' : 'var(--secondary)',
              }}
            />
          ))}
          <div className="boot-headline" style={{ marginLeft: 14 }}>
            <div style={{ fontSize: 10.5, letterSpacing: '0.18em', color: 'var(--accent-text)' }} className="font-mono">
              SMART BUILDING INTELLIGENCE // BOOT
            </div>
            <h1 style={{ margin: '2px 0 0', fontSize: 30, fontWeight: 800, color: 'var(--text-main)' }}>
              EcoPulse Agent
            </h1>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 22 }}>
          {BOOT_LINES.map((line, i) => (
            <div key={i} className="boot-line font-mono" style={{ fontSize: 11.5, color: 'var(--text-muted)', display: 'flex', gap: 8 }}>
              <span style={{ color: 'var(--secondary-text)' }}>OK</span>
              <span>{line}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 6 }} className="font-mono">
          <span style={{ color: 'var(--text-dim)' }}>PREPARING 3D BUILDING TWIN</span>
          <span ref={countRef} style={{ color: 'var(--accent-text)', fontWeight: 700 }}>0%</span>
        </div>
        <div style={{ height: 4, background: 'var(--accent-soft)', borderRadius: 99, overflow: 'hidden' }}>
          <div ref={barRef} style={{ width: '0%', height: '100%', background: 'linear-gradient(90deg, var(--accent), var(--secondary), var(--coral))' }} />
        </div>

        <button type="button" className="btn" style={{ marginTop: 18, fontSize: 11.5, padding: '6px 12px' }} onClick={onComplete}>
          Skip Intro →
        </button>
      </div>
    </div>
  )
}
