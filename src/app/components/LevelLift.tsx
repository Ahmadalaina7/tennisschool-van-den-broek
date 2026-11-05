import { useRef } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

/**
 * Eén beweging: de pagina ligt gekanteld en lager, en tilt omhoog tot ze waterpas
 * op het hogere vlak staat. Daarna verdwijnen de 3D-stijlen, zodat tekst scherp blijft.
 */
export function LevelLift({ pathname, children }: { pathname: string; children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const planeRef = useRef<HTMLDivElement>(null)
  const floorRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const stage = stageRef.current
      const plane = planeRef.current
      const floor = floorRef.current
      if (!stage || !plane) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const home = pathname === '/'
      const compact = window.matchMedia('(max-width: 760px)').matches
      stage.classList.add('is-lifting')

      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set(plane, { clearProps: 'transform' })
          stage.classList.remove('is-lifting')
        },
      })

      timeline.fromTo(
        plane,
        {
          rotationX: home ? (compact ? 16 : 28) : compact ? 10 : 16,
          y: home ? (compact ? 72 : 150) : compact ? 40 : 72,
          z: home ? (compact ? -90 : -280) : compact ? -60 : -120,
          transformOrigin: '50% 28%',
        },
        {
          rotationX: 0,
          y: 0,
          z: 0,
          duration: home ? 1.25 : 0.85,
          ease: 'expo.out',
        },
      )

      if (floor) {
        timeline.fromTo(
          floor,
          { opacity: 0.55, scale: 0.82 },
          { opacity: 0, scale: 1.08, duration: home ? 1.05 : 0.7, ease: 'power2.out' },
          0,
        )
      }
    },
    { scope: stageRef, dependencies: [pathname], revertOnUpdate: true },
  )

  return (
    <div ref={stageRef} className="level-stage flex min-h-0 flex-1 flex-col">
      <div ref={floorRef} className="level-floor" aria-hidden />
      <div ref={planeRef} className="level-plane flex flex-1 flex-col">
        {children}
      </div>
    </div>
  )
}
