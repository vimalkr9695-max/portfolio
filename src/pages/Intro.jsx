import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Intro() {
  const navigate = useNavigate()

  const handleSeeStory = () => {
    navigate('/home')
  }

  return (
    <div style={styles.page}>
      <motion.p
        style={styles.tagline}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.1, delay: 0.2 }}
      >
        Even mountains begin as dust.
      </motion.p>

      <motion.button
        style={styles.button}
        onClick={handleSeeStory}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.1, delay: 0.0 }}
        whileHover={{ borderColor: '#c0c0c0', color: '#c0c0c0' }}
      >
        See My Story
      </motion.button>
    </div>
  )
}

const styles = {
  page: {
    background: '#0a0909',
    width: '100%',
    height: '100vh',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagline: {
    color: '#c0c0c0',
    fontFamily: "-apple-system, 'Segoe UI', system-ui, sans-serif",
    fontSize: 'clamp(22px, 3vw, 40px)',
    fontWeight: 600,
    textAlign: 'center',
    zIndex: 2,
    margin: 0,
    padding: '0 20px',
  },
  button: {
    marginTop: 24,
    padding: '12px 28px',
    borderRadius: 20,
    border: '2px solid #1d1d1d',
    background: 'transparent',
    color: '#4e4848',
    fontFamily: "-apple-system, 'Segoe UI', system-ui, sans-serif",
    fontSize: 16,
    fontWeight: 500,
    cursor: 'pointer',
    zIndex: 2,
    transition: 'border-color 0.3s, color 0.3s',
  },
}