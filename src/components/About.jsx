import { useEffect, useRef, useState } from 'react'

const EXPLORING_AREAS = [
  {
    index: '01',
    title: 'UI/UX Design',
    description:
      'Structuring intuitive layouts, expressive typography, clear hierarchies, and interactive user flows in Figma.',
    tools: ['Figma', 'Wireframing', 'User Flow', 'Design Systems', 'Prototyping'],
  },
  {
    index: '02',
    title: 'Frontend Development',
    description:
      'Crafting responsive, performant, and tactile web interfaces with modern React frameworks and web standards.',
    tools: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind & CSS'],
  },
]

function About({ isPeeking = false }) {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)

  useEffect(() => {
    const currentSection = sectionRef.current
    if (!currentSection) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(currentSection)
    return () => observer.disconnect()
  }, [])

  const handlePeekClick = () => {
    const el = sectionRef.current
    if (el) {
      const navbarHeight = 72
      window.scrollTo({
        top: Math.max(0, el.offsetTop - navbarHeight),
        behavior: 'smooth',
      })
    }
  }

  const handleScrollToProjects = () => {
    const target = document.getElementById('project')
    if (target) {
      const navbarHeight = 72
      const targetY =
        target.getBoundingClientRect().top + window.scrollY - navbarHeight
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: 'smooth',
      })
    }
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`about-section ${isVisible ? 'is-visible' : ''} ${
        isPeeking ? 'is-peeking' : ''
      }`}
      aria-labelledby="about-heading"
    >
      {/* Tactile Editorial Index Tab visible when About nudges up below the Hero */}
      <div
        className="about-peek-edge"
        onClick={handlePeekClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handlePeekClick()
          }
        }}
        aria-label="Scroll down to About section"
      >
        <div className="about-peek-tab">
          <span className="peek-tab-whisper">
            Curious who’s behind this? Scroll to explore
          </span>
          <span className="peek-tab-arrow" aria-hidden="true">↓</span>
        </div>
      </div>

      <div className="section-container">
        <div className="about-layout">
          {/* Left Column: Art-Directed Collage & Interactive 3D Flip Portrait */}
          <div className="about-profile-col">
            <h2 id="about-heading" className="about-headline">
              I’m Vezajiva<span className="headline-dot">.</span>
            </h2>

            <div className="about-collage-stage">
              {/* Rotating Editorial Seal */}
              <div className="about-rotating-seal" aria-hidden="true">
                <svg viewBox="0 0 120 120" className="seal-svg">
                  <defs>
                    <path
                      id="sealCirclePath"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text className="seal-text">
                    <textPath href="#sealCirclePath" startOffset="0%" textLength="264">
                      UI/UX DESIGN • FRONTEND CODE •
                    </textPath>
                  </text>
                </svg>
                <span className="seal-center-star">✦</span>
              </div>

              <div
                className={`about-photo-wrapper ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => setIsFlipped((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setIsFlipped((prev) => !prev)
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Flip portrait photo"
                aria-pressed={isFlipped}
              >
                <div className="about-photo-offset" aria-hidden="true" />
                <div className="about-photo-inner">
                  <div className="about-photo-face about-photo-front">
                    <img
                      src="/about_pict.webp"
                      alt="Vezajiva"
                      className="about-photo"
                      loading="eager"
                      decoding="async"
                    />
                  </div>

                  <div className="about-photo-face about-photo-back">
                    <img
                      src="/about_pict_flip.webp"
                      alt="Vezajiva candid expression"
                      className="about-photo"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              {/* Overlapping Editorial Stamp Tag */}
              <div className="about-floating-stamp">
                <span className="stamp-main">Software Engineering · IPB</span>
              </div>
            </div>
          </div>

          {/* Right Column: Conversational Hook & Capabilities */}
          <div className="about-content-col">
            <p className="about-conversational-hook">
              I care about{' '}
              <span className="hl-underline-navy">how things look.</span>{' '}
              <em>And how they work.</em>
            </p>

            <p className="about-lead">
              A Software Engineering student exploring the space where{' '}
              <span className="hl-inline-burgundy">visual sensibility</span>{' '}
              meets{' '}
              <span className="hl-inline-navy">functional frontend code</span>.
            </p>

            <div className="about-divider" aria-hidden="true" />

            <div className="about-exploring">
              <div className="exploring-header-row">
                <span className="exploring-eyebrow">CURRENTLY EXPLORING &amp; PRACTICING</span>
              </div>

              <div className="exploring-grid">
                {EXPLORING_AREAS.map((item) => (
                  <div key={item.title} className="exploring-item">
                    <div className="exploring-item-top">
                      <span className="exploring-num">{item.index}</span>
                      <h3 className="exploring-title">{item.title}</h3>
                    </div>
                    <p className="exploring-desc">{item.description}</p>
                    <div className="exploring-tags">
                      {item.tools.map((tool) => (
                        <span key={tool} className="exploring-tag">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Scroll Cue to Projects */}
        <div className="section-scroll-cue-wrapper">
          <button
            type="button"
            className="section-scroll-cue-btn"
            onClick={handleScrollToProjects}
            aria-label="Scroll down to Projects section"
          >
            <span>See Featured Projects</span>
            <span className="cue-arrow-down" aria-hidden="true">
              ↓
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default About
