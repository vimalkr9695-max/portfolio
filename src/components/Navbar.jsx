import { useNavigate, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Home', path: '/home' },
  { label: 'About', path: '/about' },
  { label: 'Work', path: '/work' },
  { label: 'Blog', path: '/blog' },
]

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <>
      {/* Invisible spacer — reserves the same vertical space the fixed
          pill occupies, so page content doesn't render underneath it. */}
      <div style={styles.spacer} />

      <nav style={styles.pill}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <span
              key={item.path}
              onClick={() => {
  navigate(item.path)

  requestAnimationFrame(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })

    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  })
}}
              style={{
                ...styles.link,
                color: isActive ? '#f2f2f2' : '#7a7a7a',
                fontWeight: isActive ? 700 : 500,
              }}
            >
              {item.label}
            </span>
          )
        })}
      </nav>
    </>
  )
}

const styles = {
  spacer: {
    height: 90,
  },
  pill: {
    position: 'fixed',
    top: 'clamp(10px, 3vw, 20px)',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    maxWidth: '94vw',
    background: 'rgba(18, 17, 17, 0.85)',
    backdropFilter: 'blur(8px)',
    border: '1px solid #2a2a2a',
    borderRadius: 999,
    padding: 'clamp(4px, 1.5vw, 10px) clamp(4px, 1.5vw, 8px)',
  },
  link: {
    fontFamily: "-apple-system, 'Segoe UI', system-ui, sans-serif",
    fontSize: 'clamp(12px, 3vw, 15px)',
    cursor: 'pointer',
    transition: 'color 0.25s ease',
    padding: 'clamp(6px, 2vw, 8px) clamp(8px, 3vw, 18px)',
    borderRadius: 999,
    whiteSpace: 'nowrap',
  },
}