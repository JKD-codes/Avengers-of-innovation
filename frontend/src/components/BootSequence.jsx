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
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(rootRef.current, {
            yPercent: -100,
            duration: 0.48,
            ease: 'power3.inOut',
            force3D: true,
            onComplete: () => onCompleteRef.current?.(),
          })
        },
      })

      const counter = { val: 0 }
      tl.fromTo(
        '.boot-col',
        { scaleY: 0, transformOrigin: 'bottom center' },
        { scaleY: 1, duration: 0.45, stagger: 0.045, ease: 'expo.out', force3D: true }
      )
        .fromTo('.boot-headline', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', force3D: true }, '-=0.3')
        .fromTo('.boot-line', { x: -10, opacity: 0 }, { x: 0, opacity: 1, duration: 0.2, stagger: 0.1, ease: 'power2.out', force3D: true }, '-=0.22')
        .fromTo(
          barRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.95, ease: 'power2.inOut', force3D: true },
          0.18
        )
        .to(
          counter,
          {
            val: 100,
            duration: 0.95,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = `${Math.round(counter.val)}%`
            },
          },
          0.18
        )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="boot-overlay">
      <div className="boot-grid-bg" />
      <div style={{ position: 'relative', maxWidth: 560, width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
          <div className="brand-emblem" style={{ width: 52, height: 52, borderRadius: 14 }}>
            <img src="/brand-logo.jpg" alt="Alveo logo" className="brand-logo-img" />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 46 }}>
            {[24, 38, 46, 36, 26, 42, 32].map((h, i) => (
              <div
                key={i}
                className="boot-col"
                style={{
                  width: 6,
                  height: h,
                  borderRadius: 3,
                  background: i === 2 ? 'var(--coral)' : i % 2 === 0 ? 'var(--accent)' : 'var(--secondary)',
                }}
              />
            ))}
          </div>
          <div className="boot-headline" style={{ marginLeft: 4 }}>
            <div style={{ fontSize: 10.5, letterSpacing: '0.18em', color: 'var(--accent-text)' }} className="font-mono">
              SMART BUILDING INTELLIGENCE // BOOT
            </div>
            <h1 style={{ margin: '2px 0 0', fontSize: 30, fontWeight: 800, color: 'var(--text-main)' }}>
              Alveo Agent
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
          <div ref={barRef} style={{ width: '100%', height: '100%', transform: 'scaleX(0)', transformOrigin: 'left center', background: 'linear-gradient(90deg, var(--accent), var(--secondary), var(--coral))' }} />
        </div>
      </div>
    </div>
  )
}
