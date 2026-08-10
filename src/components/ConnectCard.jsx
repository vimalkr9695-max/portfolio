import { useState } from 'react'

export default function ConnectCard() {
  return (
    <div id="connect" style={styles.card}>
      <p style={styles.blurb}>
        Drop me a message, and let's create something people will remember.
      </p>

      <div style={styles.column}>
        <p style={styles.heading}>CONNECT</p>
        <ConnectLink
          href="https://www.linkedin.com/in/vimal-k-r-2106212a4?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          label="LinkedIn"
        />
        <ConnectLink href="https://github.com/vimalkr9695-max" label="GitHub" />
        <ConnectLink href="https://www.behance.net/vimalkr96" label="Behance" />
      </div>

      <div style={styles.column}>
        <p style={styles.heading}>GET IN TOUCH</p>
        <ConnectLink href="mailto:vimalkr9695@gmail.com" label="Email me" />
      </div>
    </div>
  )
}

function ConnectLink({ href, label }) {
  const [hover, setHover] = useState(false)
  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...styles.link,
        color: hover ? '#8a8a8a' : '#4e4848',
      }}
    >
      {label}
    </a>
  )
}

const styles = {
  card: {
    border: '2px solid #4e4848',
    borderRadius: 40,
    padding: '40px 60px',
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 70,
    fontFamily: "-apple-system, 'Segoe UI', system-ui, sans-serif",
  },
  blurb: {
    color: '#4e4848',
    fontSize: 18,
    lineHeight: 1.5,
    width: 300,
    flex: '0 0 300px',
    margin: 0,
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    flex: '0 0 auto',
  },
  heading: {
    color: '#c0c0c0',
    fontSize: 18,
    fontWeight: 600,
    margin: 0,
    marginBottom: 4,
  },
  link: {
    fontSize: 16,
    textDecoration: 'none',
    transition: 'color 0.3s',
  },
}