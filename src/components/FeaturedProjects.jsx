import { useEffect, useRef, useState } from 'react'
import { PROJECTS_DATA } from '../data/projectsData'

/**
 * Featured projects interactive showcase on the homepage.
 * Preserves 100% of the centered horizontal slider choreography + sheer gateway card,
 * upgraded with an interactive "Design & Build Note" drawer right inside the spotlight card.
 */
const FEATURED_PROJECTS = PROJECTS_DATA.slice(0, 4)
const MAX_CENTER_INDEX = 2 // 0 = Saintara, 1 = Eyva (center), 2 = Synapse

function FeaturedProjects({ onNavigateToProjects, onOpenProject }) {
  const sectionRef = useRef(null)
  const sliderRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const [activeIndex, setActiveIndex] = useState(1)
  const [openNoteProjectId, setOpenNoteProjectId] = useState(null)

  const lastWheelTime = useRef(0)
  const touchStartX = useRef(null)
  const isDragging = useRef(false)
  const mouseStartX = useRef(null)

  useEffect(() => {
    const currentSection = sectionRef.current
    if (!currentSection) return

    const rect = currentSection.getBoundingClientRect()
    if (rect.bottom < 0) {
      setIsVisible(true)
      setHasEntered(true)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        } else if (entry.boundingClientRect.top > 0) {
          setIsVisible(false)
          setHasEntered(false)
          setActiveIndex(1)
          setOpenNoteProjectId(null)
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(currentSection)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const timer = setTimeout(() => {
      setHasEntered(true)
    }, 1150)

    return () => clearTimeout(timer)
  }, [isVisible])

  const selectProjectIndex = (nextIdx) => {
    setActiveIndex(nextIdx)
    setOpenNoteProjectId(null)
  }

  // Touchpad two-finger horizontal scroll listener
  useEffect(() => {
    const container = sliderRef.current
    if (!container) return

    const handleWheel = (e) => {
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
          ? e.deltaY
          : 0

      if (Math.abs(delta) > 15) {
        const now = Date.now()
        if (now - lastWheelTime.current > 380) {
          if (delta > 15) {
            if (activeIndex === MAX_CENTER_INDEX) {
              onNavigateToProjects()
              lastWheelTime.current = now
              return
            }
            setOpenNoteProjectId(null)
            setActiveIndex((prev) => Math.min(prev + 1, MAX_CENTER_INDEX))
            lastWheelTime.current = now
          } else if (delta < -15) {
            setOpenNoteProjectId(null)
            setActiveIndex((prev) => Math.max(prev - 1, 0))
            lastWheelTime.current = now
          }
        }

        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault()
        }
      }
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [activeIndex, onNavigateToProjects])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const diffX = e.changedTouches[0].clientX - touchStartX.current
    if (diffX < -35) {
      if (activeIndex === MAX_CENTER_INDEX) {
        onNavigateToProjects()
      } else {
        setOpenNoteProjectId(null)
        setActiveIndex((prev) => Math.min(prev + 1, MAX_CENTER_INDEX))
      }
    } else if (diffX > 35) {
      setOpenNoteProjectId(null)
      setActiveIndex((prev) => Math.max(prev - 1, 0))
    }
    touchStartX.current = null
  }

  const handleMouseDown = (e) => {
    isDragging.current = true
    mouseStartX.current = e.clientX
  }

  const handleMouseUp = (e) => {
    if (!isDragging.current || mouseStartX.current === null) return
    const diffX = e.clientX - mouseStartX.current
    if (diffX < -35) {
      if (activeIndex === MAX_CENTER_INDEX) {
        onNavigateToProjects()
      } else {
        setOpenNoteProjectId(null)
        setActiveIndex((prev) => Math.min(prev + 1, MAX_CENTER_INDEX))
      }
    } else if (diffX > 35) {
      setOpenNoteProjectId(null)
      setActiveIndex((prev) => Math.max(prev - 1, 0))
    }
    isDragging.current = false
    mouseStartX.current = null
  }

  const handleScrollToExperience = () => {
    const target = document.getElementById('experience')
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
      id="project"
      ref={sectionRef}
      className={`work-section ${isVisible ? 'is-visible' : ''} ${
        hasEntered ? 'has-entered' : ''
      }`}
      aria-labelledby="project-heading"
    >
      <div className="section-container">
        {/* Asymmetrical Editorial Header */}
        <div className="work-header-editorial">
          <div className="work-header-left">
            <h2 id="project-heading" className="work-headline">
              Things I&apos;ve{' '}
              <span className="work-headline-highlight">built</span>
              <span className="headline-dot">.</span>
            </h2>
          </div>

          <div className="work-header-right">
            <p className="work-conversational-sub">
              Some things I&apos;ve{' '}
              <span className="hl-on-navy-pill">designed in Figma</span>.{' '}
              <em>Some things I&apos;ve engineered from scratch.</em>
            </p>
          </div>
        </div>

        {/* Interactive Centered Showcase Stage */}
        <div className="project-slider-container">
          <div
            ref={sliderRef}
            className="project-slider-viewport"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
          >
            <div
              className="project-slider-track"
              style={{
                transform: `translateX(calc(50% - (var(--card-width) / 2) - ${activeIndex} * (var(--card-width) + var(--card-gap))))`,
              }}
            >
              {FEATURED_PROJECTS.map((project, idx) => {
                const isClear = activeIndex === idx
                const isCenter = idx === 1
                const isSheerTeaser = idx === 3
                const isNoteOpen = isClear && openNoteProjectId === project.id

                if (isSheerTeaser) {
                  const isAtSynapse = activeIndex === MAX_CENTER_INDEX
                  return (
                    <article
                      key={project.id}
                      className={`project-slide-card is-sheer-preview-card card-initial-flank ${
                        isAtSynapse ? 'is-sheer-visible' : ''
                      }`}
                    >
                      <div className="sheer-card-masked-body" aria-hidden="true">
                        <div className="slide-media-slot">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={project.title}
                              className="card-overview-image"
                              loading="lazy"
                            />
                          ) : (
                            <div className="card-overview-blank" />
                          )}
                        </div>

                        <div className="slide-content">
                          <h3 className="slide-title">
                            {project.fullTitle || project.title}
                          </h3>
                          <p className="slide-description">
                            {project.cardDescription || project.description}
                          </p>

                          <div className="slide-card-footer">
                            <span className="slide-year-tag">{project.year}</span>
                          </div>
                        </div>
                      </div>

                      <div
                        className={`sheer-card-overlay ${
                          isAtSynapse ? 'is-visible' : ''
                        }`}
                      >
                        <button
                          type="button"
                          className="sheer-arrow-circle-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            onNavigateToProjects()
                          }}
                          title="Click for More"
                          aria-label="Click for More"
                          tabIndex={isAtSynapse ? 0 : -1}
                        >
                          <svg
                            className="sheer-chevron-svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </button>
                        <span className="sheer-gateway-caption" aria-hidden="true">
                          Click for More
                        </span>
                      </div>
                    </article>
                  )
                }

                return (
                  <article
                    key={project.id}
                    className={`project-slide-card ${
                      isClear ? 'is-active-clear' : 'is-blurred'
                    } ${isCenter ? 'card-initial-center' : 'card-initial-flank'} ${
                      !isClear ? 'is-peeking-clickable' : ''
                    }`}
                    onClick={() => {
                      if (!isClear) {
                        selectProjectIndex(idx)
                      }
                    }}
                  >
                    {/* Media Stage with Interactive "Behind the Build" Insight Drawer */}
                    <div className="slide-media-slot">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} — ${project.tagline}`}
                          className="card-overview-image"
                          loading="lazy"
                        />
                      ) : (
                        <div className="card-overview-blank" />
                      )}

                      {isClear && project.processNote && (
                        <>
                          <button
                            type="button"
                            className={`slide-insight-toggle ${
                              isNoteOpen ? 'is-open' : ''
                            }`}
                            onClick={(e) => {
                              e.stopPropagation()
                              setOpenNoteProjectId((prev) =>
                                prev === project.id ? null : project.id
                              )
                            }}
                            aria-expanded={isNoteOpen}
                          >
                            <span className="insight-sparkle" aria-hidden="true">
                              ✦
                            </span>
                            <span>
                              {isNoteOpen ? 'Close Note' : 'Behind the Build'}
                            </span>
                          </button>

                          <div
                            className={`slide-insight-drawer ${
                              isNoteOpen ? 'is-open' : ''
                            }`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="insight-drawer-kicker">
                              Here’s what I was thinking when I made this
                            </span>
                            <p className="insight-drawer-text">
                              {project.processNote}
                            </p>
                            <div className="insight-drawer-meta">
                              <span>{project.client}</span>
                              <span>·</span>
                              <span>{project.duration}</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="slide-content">
                      <div className="slide-heading-group">
                        <h3 className="slide-title">
                          {project.fullTitle || project.title}
                        </h3>
                        <p className="slide-tagline">{project.tagline}</p>
                      </div>

                      <p className="slide-description">
                        {project.cardDescription || project.description}
                      </p>

                      <div className="slide-card-footer">
                        <span className="slide-year-tag">
                          {project.client} · {project.year}
                        </span>
                        {isClear && (
                          <button
                            type="button"
                            className="slide-view-btn"
                            onClick={(e) => {
                              e.stopPropagation()
                              if (onOpenProject) {
                                onOpenProject(project.slug || project.id)
                              } else {
                                onNavigateToProjects()
                              }
                            }}
                          >
                            <span>Explore Details</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          <div className="work-bottom-controls">
            <div className="work-stage-hint">
              <span className="stage-counter">
                0{activeIndex + 1} / 03
              </span>
              <div className="stage-progress-track" aria-hidden="true">
                <div
                  className="stage-progress-fill"
                  style={{ width: `${((activeIndex + 1) / 3) * 100}%` }}
                />
              </div>
              <span className="stage-gesture-label">
                Swipe, scroll sideways, or click side cards
              </span>
            </div>

            <button
              type="button"
              className="section-scroll-cue-btn"
              onClick={handleScrollToExperience}
              aria-label="Scroll down to Experience section"
            >
              <span>See Experiences</span>
              <span className="cue-arrow-down" aria-hidden="true">
                ↓
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects
