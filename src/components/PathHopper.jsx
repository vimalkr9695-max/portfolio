import { useEffect, useRef, useState } from 'react'

export default function PathHopper({
  pathD,
  viewBox,
  stroke = '#4e4848',
  strokeWidth = 2,
  drawDuration = 2000,
  hopDuration = 6000,
  hops = 6,
  hopHeight = 30,
  eggRx = 12,
  eggRy = 16.5,
  eggFill = '#D9D9D9',
  style,
}) {
  const pathRef = useRef(null)
  const rafRef = useRef(null)
  const [drawLength, setDrawLength] = useState(0)
  const [egg, setEgg] = useState(null)

  useEffect(() => {
    const pathEl = pathRef.current
    if (!pathEl) return

    let total = 0
    try {
      total = pathEl.getTotalLength()
    } catch (e) {
      total = 0
    }
    if (!total || !isFinite(total)) return

    let cancelled = false
    const startTime = performance.now()

    function drawFrame(now) {
      if (cancelled) return
      const elapsed = now - startTime
      const t = Math.min(elapsed / drawDuration, 1)
      setDrawLength(t * total)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(drawFrame)
      } else {
        const hopStart = performance.now()
        rafRef.current = requestAnimationFrame((n) => hopFrame(n, hopStart))
      }
    }

    const PAUSE_FRACTION = 0.16 // portion of each hop spent paused on the ground

    function hopFrame(now, hopStart) {
      if (cancelled) return
      const elapsed = (now - hopStart) % hopDuration
      const progress = elapsed / hopDuration

      const segment = progress * hops
      const segmentIndex = Math.floor(segment)
      const segmentT = segment - segmentIndex

      let pathProgress, bounce, squashHeld

      if (segmentT < PAUSE_FRACTION) {
        // paused, landed, slightly squashed
        pathProgress = segmentIndex / hops
        bounce = 0
        squashHeld = 1 - segmentT / PAUSE_FRACTION // squash relaxes across the pause
      } else {
        // airborne: true parabolic arc from this landing spot to the next
        const airT = (segmentT - PAUSE_FRACTION) / (1 - PAUSE_FRACTION)
        pathProgress = (segmentIndex + airT) / hops
        bounce = 4 * airT * (1 - airT) // parabola: 0 -> 1 -> 0
        squashHeld = 0
      }

      const clampedProgress = Math.min(Math.max(pathProgress, 0), 1)
      const pt = pathEl.getPointAtLength(clampedProgress * total)

      const stretch = bounce // 0 at ground, 1 at peak
      const squash = squashHeld // 1 right after landing, fading to 0

      setEgg({
        x: pt.x,
        y: pt.y - bounce * hopHeight,
        scaleX: 1 - stretch * 0.35 + squash * 0.35,
        scaleY: 1 + stretch * 0.4 - squash * 0.3,
      })
      rafRef.current = requestAnimationFrame((n) => hopFrame(n, hopStart))
    }

    rafRef.current = requestAnimationFrame(drawFrame)

    return () => {
      cancelled = true
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [pathD, drawDuration, hopDuration, hops, hopHeight])

  return (
    <svg viewBox={viewBox} style={{ ...styles.svg, ...style }}>
      <path
        ref={pathRef}
        d={pathD}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={9999}
        strokeDashoffset={9999 - drawLength}
      />
      {egg && (
        <g transform={`translate(${egg.x} ${egg.y}) scale(${egg.scaleX} ${egg.scaleY})`}>
          <ellipse cx="0" cy={-eggRy} rx={eggRx} ry={eggRy} fill={eggFill} />
        </g>
      )}
    </svg>
  )
}

const styles = {
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    pointerEvents: 'none',
  },
}