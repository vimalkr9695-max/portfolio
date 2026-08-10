import { useState } from 'react'

export default function ContactBlock() {
  return (
    <div className="cb-wrap" style={styles.wrap}>
      <style>{`
        @media (max-width: 600px) {
          .cb-wrap { gap: 14px !important; padding: 10px 10px 0 !important; }
          .cb-social-row { gap: 14px !important; }
          .cb-social-link { font-size: 12px !important; }
          .cb-email-wrap { gap: 6px !important; }
          .cb-email-btn { font-size: 12px !important; padding: 6px 14px !important; }
        }
      `}</style>
      <div className="cb-social-row" style={styles.socialRow}>
        <SocialLink
          href="https://www.linkedin.com/in/vimal-k-r-2106212a4?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          label="LinkedIn"
        />
        <SocialLink href="https://github.com/vimalkr9695-max" label="GitHub" />
        <SocialLink href="https://www.behance.net/vimalkr96" label="Behance" />
      </div>

      <EmailButton />
    </div>
  )
}

function SocialLink({ href, label }) {
  const [hover, setHover] = useState(false)
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="cb-social-link"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...styles.socialLink,
        color: hover ? '#c0c0c0' : '#4e4848',
      }}
    >
      {label}
    </a>
  )
}

function EmailButton() {
  const [hover, setHover] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleClick = (e) => {
    navigator.clipboard?.writeText('vimalkr9695@gmail.com').then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="cb-email-wrap" style={styles.emailWrap}>
      <a
        href="mailto:vimalkr9695@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        className="cb-email-btn"
        onClick={handleClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          ...styles.emailBtn,
          background: hover ? '#e8e6e1' : 'transparent',
          borderColor: hover ? '#e8e6e1' : '#4e4848',
          color: hover ? '#0a0909' : '#4e4848',
        }}
      >
        SHOOT ME AN EMAIL
      </a>
    </div>
  )
}

const styles = {
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 30,
    padding: '20px 20px 0',
  },
  socialRow: {
    display: 'flex',
    gap: 30,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  socialLink: {
    fontFamily: "-apple-system, 'Segoe UI', system-ui, sans-serif",
    fontSize: 'clamp(18px, 2.2vw, 22px)',
    textDecoration: 'none',
    transition: 'color 0.3s ease',
  },
  emailWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
  },
  copiedNote: {
    fontSize: 14,
    color: '#8a8a8a',
    transition: 'opacity 0.3s ease',
  },
  emailBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid #4e4848',
    borderRadius: 50,
    padding: 'clamp(14px, 3vw, 10px) clamp(24px, 5vw, 30px)',
    maxWidth: '90vw',
    fontFamily: "-apple-system, 'Segoe UI', system-ui, sans-serif",
    fontSize: 'clamp(18px, 2.4vw, 24px)',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'background 0.3s ease, border-color 0.3s ease, color 0.3s ease',
    textAlign: 'center',
  },
}