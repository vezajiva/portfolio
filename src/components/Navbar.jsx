import { useEffect, useRef, useState } from 'react'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'project', label: 'Project' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

const SECTION_WHISPERS = {
  about: '01 — Introducing how I see & build',
  project: '02 — Selected design & frontend work',
  experience: '03 — Rooms beyond the code editor',
  contact: '04 — Open for thoughtful collaborations',
}

function Navbar({ isDocked = false }) {
  const [activeSection, setActiveSection] = useState('')
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  })
  const navLinksRef = useRef(null)
  const activeSectionRef = useRef('')

  useEffect(() => {
    let sectionEls = []
    let rafId = null

    const cacheElements = () => {
      sectionEls = NAV_ITEMS.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }))
    }

    const updateActive = () => {
      rafId = null
      const scrollY = window.scrollY
      const scrollPosition = scrollY + 160

      let nextSection = ''

      const isAtBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 60

      if (isAtBottom) {
        nextSection = 'contact'
      } else {
        for (let i = sectionEls.length - 1; i >= 0; i--) {
          const item = sectionEls[i]
          if (item.el && scrollPosition >= item.el.offsetTop) {
            nextSection = item.id
            break
          }
        }
      }

      if (activeSectionRef.current !== nextSection) {
        activeSectionRef.current = nextSection
        setActiveSection(nextSection)
      }
    }

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateActive)
      }
    }

    cacheElements()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', cacheElements, { passive: true })
    updateActive()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', cacheElements)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    const updateIndicator = () => {
      if (!activeSection || !navLinksRef.current) {
        setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }))
        return
      }

      const activeEl = navLinksRef.current.querySelector(
        `.nav-link-item[data-id="${activeSection}"]`
      )

      if (activeEl) {
        setIndicatorStyle({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
          opacity: 1,
        })
      } else {
        setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }))
      }
    }

    updateIndicator()
    window.addEventListener('resize', updateIndicator)

    if (document.fonts?.ready) {
      document.fonts.ready.then(updateIndicator)
    }

    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeSection, isDocked])

  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    const targetElement = document.getElementById(sectionId)
    if (targetElement) {
      const navbarHeight = 72
      const targetY =
        targetElement.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: 'smooth',
      })

      window.history.pushState(null, '', `#${sectionId}`)
      setActiveSection(sectionId)
    }
  }

  const activeWhisper =
    SECTION_WHISPERS[activeSection]

  return (
    <header
      className={`navbar-wrapper ${isDocked ? 'is-visible is-scrolled' : 'is-hidden'}`}
    >
      <nav className="navbar" aria-label="Primary Navigation">
        {/* Left cluster: space for docked V. + live conversational section ticker */}
        <div className="nav-left-cluster">
          <div className="nav-brand-spacer" aria-hidden="true" />
          <div className="nav-live-whisper" aria-live="polite">
            <span className="nav-whisper-sep" aria-hidden="true">/</span>
            <span key={activeWhisper} className="nav-whisper-text">
              {activeWhisper}
            </span>
          </div>
        </div>

        {/* Right cluster: navigation links with sliding indicator */}
        <div className="nav-right-cluster">
          <div ref={navLinksRef} className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  data-id={item.id}
                  href={`#${item.id}`}
                  tabIndex={isDocked ? 0 : -1}
                  className={`nav-link-item ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                </a>
              )
            })}

            <span
              className="nav-indicator-line"
              style={{
                transform: `translateX(${indicatorStyle.left}px)`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
