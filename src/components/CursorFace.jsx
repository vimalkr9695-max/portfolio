import { useEffect, useRef, useState } from 'react'

const IDLE_TIMEOUT = 2000
const IDLE_EXPRESSION_DURATION = 3000

const BLINK_MIN = 2500
const BLINK_MAX = 6000

const IDLE_EXPRESSIONS = ['sleepy', 'angry', 'sad', 'excited']

const ENTRANCE_EYES_DELAY = 500
const ENTRANCE_MOUTH_DELAY = 850

export default function CursorFace() {
  const containerRef = useRef(null)
  const pupilLRef = useRef(null)
  const pupilRRef = useRef(null)

  const [hoverEye, setHoverEye] = useState(null)
  const [hiddenEye, setHiddenEye] = useState(null)
  const [blinking, setBlinking] = useState(false)
  const [idleExpression, setIdleExpression] = useState(null)
  const [eyesIn, setEyesIn] = useState(false)
  const [mouthIn, setMouthIn] = useState(false)
  
  // Responsive sizing state
  const [faceScale, setFaceScale] = useState(1)

  // --------------------------------------------------
  // RESPONSIVE SIZING
  // --------------------------------------------------

  useEffect(() => {
    function updateSize() {
      const width = window.innerWidth
      
      if (width < 400) {
        setFaceScale(0.35)
      } else if (width < 600) {
        setFaceScale(0.45)
      } else if (width < 768) {
        setFaceScale(0.6)
      } else if (width < 1024) {
        setFaceScale(0.8)
      } else {
        setFaceScale(1)
      }
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // --------------------------------------------------
  // STAGED ENTRANCE
  // --------------------------------------------------

  useEffect(() => {
    const t1 = setTimeout(
      () => setEyesIn(true),
      ENTRANCE_EYES_DELAY
    )

    const t2 = setTimeout(
      () => setMouthIn(true),
      ENTRANCE_MOUTH_DELAY
    )

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  // --------------------------------------------------
  // CURSOR TRACKING + GLOBAL EYE HOVER DETECTION
  // --------------------------------------------------

  useEffect(() => {
    function handleMove(e) {
      const container = containerRef.current
      if (!container) return

      const eyes = container.querySelectorAll(
        '[data-eye-center]'
      )

      let hoveredEye = null

      eyes.forEach((eyeEl) => {
        const pupil =
          eyeEl.dataset.eye === 'L'
            ? pupilLRef.current
            : pupilRRef.current

        if (!pupil) return

        const rect = eyeEl.getBoundingClientRect()

        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2

        const dx = e.clientX - cx
        const dy = e.clientY - cy

        const dist = Math.min(
          Math.hypot(dx, dy),
          40
        )

        const angle = Math.atan2(dy, dx)

        const ox =
          Math.cos(angle) * (dist * 0.28)

        const oy =
          Math.sin(angle) * (dist * 0.28)

        pupil.style.transform =
          `translate(${ox}px, ${oy}px)`

        // ------------------------------------------
        // GLOBAL HOVER DETECTION
        // ------------------------------------------

        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom

        if (inside) {
          hoveredEye = eyeEl.dataset.eye
        }
      })

      setHoverEye(hoveredEye)
    }

    window.addEventListener(
      'mousemove',
      handleMove
    )

    return () => {
      window.removeEventListener(
        'mousemove',
        handleMove
      )
    }
  }, [])

  // --------------------------------------------------
  // GLOBAL EYE CLICK DETECTION
  // --------------------------------------------------

  useEffect(() => {
    function handleClick(e) {
      const container = containerRef.current
      if (!container) return

      const eyes = container.querySelectorAll(
        '[data-eye-center]'
      )

      eyes.forEach((eyeEl) => {
        const rect =
          eyeEl.getBoundingClientRect()

        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom

        if (inside) {
          const eye =
            eyeEl.dataset.eye

          setHiddenEye(eye)

          setTimeout(() => {
            setHiddenEye(null)
          }, 2000)
        }
      })
    }

    window.addEventListener(
      'click',
      handleClick
    )

    return () => {
      window.removeEventListener(
        'click',
        handleClick
      )
    }
  }, [])

  // --------------------------------------------------
  // IDLE EXPRESSIONS
  // --------------------------------------------------

  useEffect(() => {
    let idleTimer
    let expressionTimer
    let lastExpression = null

    function getRandomExpression() {
      let available = IDLE_EXPRESSIONS

      if (lastExpression) {
        available =
          IDLE_EXPRESSIONS.filter(
            (expression) =>
              expression !== lastExpression
          )
      }

      const next =
        available[
          Math.floor(
            Math.random() *
              available.length
          )
        ]

      lastExpression = next

      return next
    }

    function startIdleExpression() {
      const nextExpression =
        getRandomExpression()

      setIdleExpression(nextExpression)

      expressionTimer = setTimeout(() => {
        startIdleExpression()
      }, IDLE_EXPRESSION_DURATION)
    }

    function resetIdle() {
      clearTimeout(idleTimer)
      clearTimeout(expressionTimer)

      setIdleExpression(null)

      idleTimer = setTimeout(() => {
        startIdleExpression()
      }, IDLE_TIMEOUT)
    }

    window.addEventListener(
      'mousemove',
      resetIdle
    )

    resetIdle()

    return () => {
      window.removeEventListener(
        'mousemove',
        resetIdle
      )

      clearTimeout(idleTimer)
      clearTimeout(expressionTimer)
    }
  }, [])

  // --------------------------------------------------
  // AUTOMATIC BLINKING
  // --------------------------------------------------

  useEffect(() => {
    let cancelled = false
    let blinkTimer
    let closeTimer

    function scheduleBlink() {
      const delay =
        BLINK_MIN +
        Math.random() *
          (BLINK_MAX - BLINK_MIN)

      blinkTimer = setTimeout(() => {
        if (cancelled) return

        setBlinking(true)

        closeTimer = setTimeout(() => {
          if (cancelled) return

          setBlinking(false)

          scheduleBlink()
        }, 140)
      }, delay)
    }

    scheduleBlink()

    return () => {
      cancelled = true

      clearTimeout(blinkTimer)
      clearTimeout(closeTimer)
    }
  }, [])

  // --------------------------------------------------
  // EYE STATE
  // --------------------------------------------------

  // Automatic blink + entrance + sleepy expression.
  // Hover is intentionally NOT included here.
  const isClosed = (eye) =>
    !eyesIn ||
    blinking ||
    idleExpression === 'sleepy'

  // Separate hover state so it can have
  // its own closing amount.
  const isHovering = (eye) =>
    hoverEye === eye

  // --------------------------------------------------
  // MOUTH EXPRESSIONS
  // --------------------------------------------------

  let mouthState = 'idle'

  if (
    idleExpression === 'excited' ||
    hoverEye
  ) {
    mouthState = 'excited'
  } else if (
    idleExpression === 'sleepy'
  ) {
    mouthState = 'sleepy'
  } else if (
    idleExpression === 'sad'
  ) {
    mouthState = 'sad'
  } else if (
    idleExpression === 'angry'
  ) {
    mouthState = 'angry'
  }

  const mouthSizes = {
    idle: {
      width: 12,
      height: 18,
    },

    excited: {
      width: 22,
      height: 16,
    },

    sleepy: {
      width: 8,
      height: 8,
    },

    sad: {
      width: 14,
      height: 10,
    },

    angry: {
      width: 10,
      height: 14,
    },
  }

  const m = mouthSizes[mouthState]

  // WRAP STYLE - FIXED: scales from center, stays in place with padding
  const wrapStyle = {
    ...styles.wrap,
    transform: `scale(${faceScale})`,
    transformOrigin: 'center center',
    padding: `clamp(60px, 10vw, 150px) 0 clamp(20px, 3vw, 50px) 0`,
  }

  return (
    <div ref={containerRef} className="cursorface-wrap" style={wrapStyle}>

      <style>
        {`
          @keyframes cursorface-mouth-pulse {
            0%, 100% {
              transform: scaleY(1);
            }

            50% {
              transform: scaleY(1.25);
            }
          }

          @keyframes cursorface-excited-mouth {
            0%, 100% {
              transform: scale(1);
            }

            50% {
              transform:
                scaleX(1.2)
                scaleY(1.15);
            }
          }

          @keyframes cursorface-sad-mouth {
            0%, 100% {
              transform: scaleY(1);
            }

            50% {
              transform: scaleY(0.75);
            }
          }
        `}
      </style>

      {/* EYES */}

      <div
        style={{
          ...styles.eyesRow,
          opacity: 1,
          transform: 'scale(1)',
        }}
      >
        <Eye
          eye="L"
          closed={isClosed('L')}
          hovering={isHovering('L')}
          hidden={hiddenEye === 'L'}
          pupilRef={pupilLRef}
          expression={idleExpression}
        />

        <Eye
          eye="R"
          closed={isClosed('R')}
          hovering={isHovering('R')}
          hidden={hiddenEye === 'R'}
          pupilRef={pupilRRef}
          expression={idleExpression}
        />
      </div>

      {/* MOUTH */}

      <div
        style={{
          ...styles.mouth,

          width: m.width,
          height: m.height,

          borderRadius:
            mouthState === 'excited'
              ? '50%'
              : mouthState === 'sad'
              ? '50% 50% 20% 20%'
              : mouthState === 'angry'
              ? '40%'
              : '50% / 60%',

          opacity: mouthIn ? 1 : 0,

          transform: mouthIn
            ? 'scale(1)'
            : 'scale(0.4)',

          animation:
            mouthIn &&
            mouthState === 'idle'
              ? 'cursorface-mouth-pulse 2.6s ease-in-out infinite'
              : mouthIn &&
                mouthState === 'excited'
              ? 'cursorface-excited-mouth 1.2s ease-in-out infinite'
              : mouthIn &&
                mouthState === 'sad'
              ? 'cursorface-sad-mouth 2s ease-in-out infinite'
              : 'none',
        }}
      />
    </div>
  )
}

// ==================================================
// EYE COMPONENT
// ==================================================

function Eye({
  eye,
  closed,
  hovering,
  hidden,
  pupilRef,
  expression,
}) {
  const size =
    expression === 'angry'
      ? 54
      : expression === 'sad'
      ? 52
      : 54

  return (
    <div
      data-eye-center
      data-eye={eye}
      style={{
        ...styles.eye,

        width: size,
        height: size,

        opacity: hidden ? 0 : 1,

        transition:
          'width 0.2s ease, opacity 0.2s ease',
      }}
    >

      {/* PUPIL */}

      <div
        ref={pupilRef}
        style={{
          ...styles.pupil,

          transform:
            expression === 'sad'
              ? 'translateY(3px)'
              : expression === 'angry'
              ? 'translateY(2px)'
              : 'translate(0, 0)',
        }}
      />

      {/* TOP EYELID */}

      <div
        style={{
          ...styles.eyelid,

          top:
            closed
              ? '-20%'
              : hovering
              ? '-8%'
              : '-8%',

          height:
            closed
              ? '70%'
              : hovering
              ? '35%'
              : expression === 'angry'
              ? '30%'
              : expression === 'sad'
              ? '8%'
              : '0%',

          transition:
            'height 0.12s ease, top 0.12s ease',
        }}
      />

      {/* BOTTOM EYELID */}

      <div
        style={{
          ...styles.eyelid,

          bottom:
            closed
              ? '-20%'
              : hovering
              ? '-8%'
              : '-8%',

          height:
            closed
              ? '70%'
              : hovering
              ? '35%'
              : expression === 'sleepy'
              ? '18%'
              : '0%',

          transition:
            'height 0.12s ease, bottom 0.12s ease',
        }}
      />

    </div>
  )
}

// ==================================================
// STYLES
// ==================================================

const styles = {
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
    userSelect: 'none',
    pointerEvents: 'none',
    width: '100%',
    transition: 'transform 0.2s ease, padding 0.2s ease',
    position: 'relative',
    zIndex: 2,
  },

  eyesRow: {
    display: 'flex',
    gap: 20,

    transition:
      'opacity 0.35s ease, transform 0.35s ease',
  },

  eye: {
    background: '#d9d9d9',
    borderRadius: '50%',
    border: '2px solid #0a0909',

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    cursor: 'pointer',

    position: 'relative',

    // Mouse interaction is handled globally.
    pointerEvents: 'none',

    // Allows eyelids to extend outside the eye.
    overflow: 'visible',
  },

  pupil: {
    width: '38%',
    height: '38%',

    borderRadius: '50%',

    background: '#0a0909',

    transition:
      'transform 0.05s linear',

    position: 'relative',

    zIndex: 1,
  },

  eyelid: {
    position: 'absolute',

    left: '-8%',
    width: '116%',

    background: '#0a0909',

    zIndex: 2,

    transition:
      'height 0.12s ease, top 0.12s ease, bottom 0.12s ease',
  },

  mouth: {
    background: '#d9d9d9',

    transition:
      'width 0.25s ease, height 0.25s ease, border-radius 0.25s ease, opacity 0.35s ease, transform 0.35s ease',
  }
}