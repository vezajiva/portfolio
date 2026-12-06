import { useEffect, useRef, useState } from 'react'

function MailIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="1 3.5 22 17"
      width="21"
      height="17"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  )
}

function GithubIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="1.6 1.6 20.8 20.8"
      width="21"
      height="21"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

function LinkedinIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 32 448 448"
      width="19"
      height="19"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
    </svg>
  )
}

function InstagramIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

const EMAIL_ADDRESS = 'vezajivamaheswari@gmail.com'

const CONTACT_LINKS = [
  {
    id: 'email',
    num: '01',
    label: 'Email',
    note: 'Open Gmail compose',
    value: EMAIL_ADDRESS,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}`,
    icon: MailIcon,
  },
  {
    id: 'github',
    num: '02',
    label: 'GitHub',
    note: 'See how I structure code',
    value: 'github.com/vezajiva',
    href: 'https://github.com/vezajiva',
    icon: GithubIcon,
  },
  {
    id: 'linkedin',
    num: '03',
    label: 'LinkedIn',
    note: 'Connect professionally',
    value: 'linkedin.com/in/vezajiva',
    href: 'https://linkedin.com/in/vezajiva',
    icon: LinkedinIcon,
  },
  {
    id: 'instagram',
    num: '04',
    label: 'Instagram',
    note: 'Life & visual fragments',
    value: '@vezajiva',
    href: 'https://www.instagram.com/vezajiva/',
    icon: InstagramIcon,
  },
]

function Contact() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const currentSection = sectionRef.current
    if (!currentSection) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(currentSection)
    return () => observer.disconnect()
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`contact-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="section-container">
        <div className="contact-editorial-top">
          <div className="contact-eyebrow-row">
          </div>
          <h2 id="contact-heading" className="contact-display-statement">
            Good interfaces start with a{' '}
            <span className="contact-headline-italic">good conversation.</span>
          </h2>
        </div>

        <div className="contact-grid">
          <div className="contact-left">
            <p className="contact-intro">
              Whether it&apos;s a{' '}
              <span className="hl-inline-burgundy">UI/UX role</span>, a{' '}
              <span className="hl-inline-navy">frontend build</span>, an
              internship, or just geeking out over{' '}
              <span className="hl-underline-navy">
                typography and micro-interactions
              </span>
              , my inbox is always open.
            </p>

            <div className="contact-actions-row">
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-cv-btn"
              >
                <span>View My CV</span>
                <span className="contact-cv-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>

              <button
                type="button"
                className={`contact-copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
              >
                <span>
                  {copied ? 'Copied! Talk soon ✦' : 'Copy Email Address'}
                </span>
              </button>
            </div>
          </div>

          <div className="contact-right">
            <ul className="contact-links-list" aria-label="Contact channels">
              {CONTACT_LINKS.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.id} className="contact-link-item">
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith('http') ? '_blank' : undefined
                      }
                      rel={
                        item.href.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className="contact-link-anchor"
                      aria-label={`${item.label}: ${item.value}`}
                      title={item.label}
                    >
                      <span className="contact-link-num" aria-hidden="true">
                        {item.num}
                      </span>
                      <span className="contact-link-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="contact-link-text">
                        <span className="contact-link-meta">{item.label}</span>
                        <span className="contact-link-value">{item.value}</span>
                      </span>
                      {/* <span className="contact-link-note" aria-hidden="true">
                        {item.note}
                      </span> */}
                      <span className="contact-link-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <footer className="site-footer">
          <p className="footer-copyright">
            &copy; 2026 Vezajiva Ariesta Maheswari
          </p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
