import { useEffect, useRef, useState } from 'react'
import { EXPERIENCES_DATA, EXPERIENCE_PILLARS } from '../data/experiencesData'
import PhotoCarousel from './PhotoCarousel'

/**
 * Scalable 4 Pillars Split Storyboard — Upgraded into an Interactive Documentary Index
 * - Left column: Editorial Competency Index with oversized numerals & hover polaroid photo peek stacks
 * - Right column: Documentary Showcase Stage with PhotoCarousel, certificates, and PDF modals
 */
function Experience({ onNavigateToExperiences }) {
  const sectionRef = useRef(null)
  const pillsContainerRef = useRef(null)
  const showcaseRef = useRef(null)
  const isFirstRender = useRef(true)
  const [isVisible, setIsVisible] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [activePillarIndex, setActivePillarIndex] = useState(0)
  const [activeItemIndex, setActiveItemIndex] = useState(0)

  useEffect(() => {
    const currentSection = sectionRef.current
    if (!currentSection) return

    const rect = currentSection.getBoundingClientRect()
    if (rect.bottom < 0) {
      setIsVisible(true)
      setHasEntered(true)
      setIsDetailOpen(true)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        } else if (entry.boundingClientRect.top > 0) {
          setIsVisible(false)
          setHasEntered(false)
          setIsDetailOpen(false)
          setActiveItemIndex(0)
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(currentSection)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    // Preload each pillar's lead image once Experience enters viewport so Open Story never stutters on first click
    EXPERIENCE_PILLARS.forEach((pillar) => {
      const firstItem = EXPERIENCES_DATA.find((item) => item.id === pillar.itemIds[0])
      const leadSrc = firstItem?.images?.[0] || firstItem?.image
      if (leadSrc) {
        const img = new window.Image()
        img.src = leadSrc
      }
    })

    const timer = setTimeout(() => {
      setHasEntered(true)
    }, 1150)

    return () => clearTimeout(timer)
  }, [isVisible])

  useEffect(() => {
    if (isFirstRender.current || !isDetailOpen) {
      if (isFirstRender.current) isFirstRender.current = false
      return
    }

    if (!pillsContainerRef.current) return
    const container = pillsContainerRef.current

    if (activeItemIndex === 0) {
      container.scrollTo({ left: 0, behavior: 'smooth' })
      return
    }

    const activePill = container.querySelector(
      '.storyboard-subnav-pill.is-active'
    )
    if (activePill && container.offsetWidth > 120) {
      const pillLeft = activePill.offsetLeft
      const pillWidth = activePill.offsetWidth
      const containerWidth = container.offsetWidth
      container.scrollTo({
        left: Math.max(0, pillLeft - containerWidth / 2 + pillWidth / 2),
        behavior: 'smooth',
      })
    }
  }, [activeItemIndex, activePillarIndex, isDetailOpen])

  const handleSelectPillar = (idx) => {
    setActivePillarIndex(idx)
    setActiveItemIndex(0)
    setIsDetailOpen(true)

    if (typeof window !== 'undefined' && window.innerWidth <= 960) {
      setTimeout(() => {
        showcaseRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        })
      }, 120)
    }
  }

  const currentPillar = EXPERIENCE_PILLARS[activePillarIndex]
  const pillarExperiences = currentPillar.itemIds
    .map((id) => EXPERIENCES_DATA.find((item) => item.id === id))
    .filter(Boolean)

  const activeExperience =
    pillarExperiences[activeItemIndex] || pillarExperiences[0]

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`experience-section ${isVisible ? 'is-visible' : ''} ${
        hasEntered ? 'has-entered' : ''
      }`}
      aria-labelledby="experience-heading"
    >
      <div className="section-container">
        <div className="experience-header-editorial">
          <div className="experience-header-left">
            <h2 id="experience-heading" className="experience-headline">
              Things I&apos;ve{' '}
              <span className="hl-editorial-burgundy">done</span>
              <span className="headline-dot">.</span>
            </h2>
          </div>
          <div className="experience-header-right">
            <p className="experience-conversational-sub">
              <span className="hl-inline-navy">Communities</span>,{' '}
              <span className="hl-inline-burgundy">national research</span>, and
              campus leadership that shaped how I listen, communicate, and
              collaborate.
            </p>
          </div>
        </div>

        {/* 4-Pillar Split Documentary Storyboard */}
        <div
          className={`storyboard-container ${
            isDetailOpen ? 'is-detail-open' : ''
          }`}
        >
          {/* Left Column: Editorial Competency Index with Hover Thumbnail Stacks */}
          <div
            className="storyboard-list"
            role="tablist"
            aria-label="Experience competency pillars"
          >
            {EXPERIENCE_PILLARS.map((pillar, idx) => {
              const isActive = isDetailOpen && idx === activePillarIndex
              const itemsCount = pillar.itemIds.length
              const previewThumbs = pillar.itemIds
                .map((id) => EXPERIENCES_DATA.find((item) => item.id === id)?.image)
                .filter(Boolean)
                .slice(0, 2)

              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`storyboard-item-btn pillar-item-${idx} ${
                    isActive ? 'is-active' : ''
                  }`}
                  onClick={() => handleSelectPillar(idx)}
                >
                  <div className="storyboard-accent-track">
                    <div className="storyboard-accent-bar" />
                  </div>

                  <span className="storyboard-big-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="storyboard-item-body">
                    <div className="storyboard-item-meta">
                      <span className="storyboard-index">
                        {pillar.categoryBadge || `PILLAR 0${idx + 1}`}
                      </span>
                      <span className="storyboard-count-pill">
                        {itemsCount} {itemsCount > 1 ? 'Stories' : 'Story'}
                      </span>
                    </div>

                    <h3 className="storyboard-item-title">{pillar.title}</h3>
                    <div className="storyboard-item-bottom">
                      <span className="storyboard-item-org">
                        {pillar.tagline}
                      </span>
                      <span
                        className="storyboard-open-hint"
                        aria-hidden="true"
                      >
                        {isActive ? 'Reading ●' : 'Open Story'}
                      </span>
                    </div>
                  </div>

                  {/* Tactile Mini Polaroid Thumbnail Stack (smoothly collapses when detail opens) */}
                  {previewThumbs.length > 0 && (
                    <div className="pillar-thumb-stack" aria-hidden="true">
                      {previewThumbs.map((src, tIdx) => (
                        <img
                          key={src}
                          src={src}
                          alt=""
                          loading="lazy"
                          className={`pillar-mini-thumb thumb-${tIdx}`}
                        />
                      ))}
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          {/* Right Column: Cinematic Documentary Showcase Stage */}
          <div ref={showcaseRef} className="storyboard-showcase">
            <div className="storyboard-showcase-inner">
              <div className="storyboard-frame-card">
                {/* Documentary Showcase Header */}
                <div className="storyboard-doc-topline">
                  <button
                    type="button"
                    className="doc-collapse-btn"
                    onClick={() => setIsDetailOpen(false)}
                    aria-label="Collapse showcase view"
                  >
                    <span>Close View ×</span>
                  </button>
                </div>

                <div className="storyboard-subnav-bar">
                  <div
                    ref={pillsContainerRef}
                    className="storyboard-subnav-pills"
                    role="tablist"
                    aria-label="Items in selected pillar"
                  >
                    {pillarExperiences.map((exp, expIdx) => {
                      const isSubActive = expIdx === activeItemIndex
                      return (
                        <button
                          key={exp.id}
                          type="button"
                          role="tab"
                          aria-selected={isSubActive}
                          className={`storyboard-subnav-pill ${
                            isSubActive ? 'is-active' : ''
                          }`}
                          onClick={() => setActiveItemIndex(expIdx)}
                        >
                          <span className="subnav-pill-num">{expIdx + 1}.</span>
                          <span className="subnav-pill-title">
                            {exp.title.trim()}
                          </span>
                          {(exp.hasCertificate || exp.pdfUrl || exp.articleUrl) && (
                            <span
                              className="subnav-cert-icon"
                              title="Featured Milestone"
                            >
                              ★
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>

                  <div className="storyboard-subnav-arrows">
                    <button
                      type="button"
                      className="subnav-arrow-btn"
                      onClick={() =>
                        setActiveItemIndex((prev) =>
                          prev === 0 ? pillarExperiences.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous item in pillar"
                      disabled={pillarExperiences.length <= 1}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="15"
                        height="15"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="subnav-arrow-btn"
                      onClick={() =>
                        setActiveItemIndex(
                          (prev) => (prev + 1) % pillarExperiences.length
                        )
                      }
                      aria-label="Next item in pillar"
                      disabled={pillarExperiences.length <= 1}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="15"
                        height="15"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="storyboard-photo-slot">
                  <PhotoCarousel
                    images={
                      activeExperience.images ||
                      (activeExperience.image ? [activeExperience.image] : [])
                    }
                    alt={activeExperience.title.trim()}
                    hasCertificate={activeExperience.hasCertificate}
                    certificateImage={activeExperience.certificateImage}
                    certificatePdf={activeExperience.certificatePdf}
                    pdfUrl={activeExperience.pdfUrl}
                    articleUrl={activeExperience.articleUrl}
                    actionLabel={activeExperience.actionLabel}
                    actionType={activeExperience.actionType}
                    year={activeExperience.year}
                    className="storyboard-carousel-frame"
                  />
                </div>

                <div
                  key={`desc-${activeExperience.id}`}
                  className="storyboard-detail-content"
                >
                  <div className="storyboard-detail-header">
                    <span className="storyboard-detail-cat">
                      {activeExperience.category}
                    </span>
                    <h4 className="storyboard-detail-title">
                      {activeExperience.title.trim()}
                    </h4>
                    <span className="storyboard-detail-org">
                      {activeExperience.organization} · {activeExperience.year}
                    </span>
                  </div>

                  <p className="storyboard-detail-desc">
                    {activeExperience.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="experience-action-wrapper">
          <button
            type="button"
            className="experience-view-all-btn"
            onClick={onNavigateToExperiences}
          >
            <span>Open Complete Experience Archive</span>
            <span className="btn-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Experience
