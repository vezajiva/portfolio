import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import FeaturedProjects from '../components/FeaturedProjects'
import Experience from '../components/Experience'
import Contact from '../components/Contact'

function Home({
  onNavigateToProjects,
  onOpenProject,
  onNavigateToExperiences,
}) {
  const [isDocked, setIsDocked] = useState(() =>
    typeof window !== 'undefined' && window.scrollY > 300
  )
  const [hasScrolled, setHasScrolled] = useState(() =>
    typeof window !== 'undefined' && window.scrollY > 15
  )
  const [typingDone, setTypingDone] = useState(() =>
    typeof window !== 'undefined' && window.scrollY > 20
  )
  const [typingTrigger, setTypingTrigger] = useState(1)
  const [isReturningToTop, setIsReturningToTop] = useState(false)
  const waitingForTopRef = useRef(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const vh = window.innerHeight || 800
      const dockThreshold = vh * 0.65
      const shouldDock = currentScrollY >= dockThreshold * 0.95
      const scrolled = currentScrollY > 15

      setIsDocked((prev) => (prev !== shouldDock ? shouldDock : prev))
      setHasScrolled((prev) => (prev !== scrolled ? scrolled : prev))

      // When returning to top after clicking "V.", trigger typewriter once at the top
      if (waitingForTopRef.current && currentScrollY <= 8) {
        waitingForTopRef.current = false
        setIsReturningToTop(false)
        setTypingTrigger((prev) => prev + 1)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleBrandClick = useCallback(() => {
    setTypingDone(false)

    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname)
    }

    if (window.scrollY <= 8) {
      setIsReturningToTop(false)
      setTypingTrigger((prev) => prev + 1)
    } else {
      waitingForTopRef.current = true
      setIsReturningToTop(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const handleTypingComplete = useCallback(() => {
    setTypingDone(true)
  }, [])

  // About section nudges up ("nyundul-nyundul") only after typing finishes and before user scrolls
  const shouldNudgeAbout = typingDone && !hasScrolled && !isReturningToTop

  return (
    <div className="home-page">
      <Navbar isDocked={isDocked} />
      <main>
        <Hero
          typingTrigger={typingTrigger}
          isReturningToTop={isReturningToTop}
          onTypingComplete={handleTypingComplete}
          onBrandClick={handleBrandClick}
        />
        <About isPeeking={shouldNudgeAbout} />
        <FeaturedProjects
          onNavigateToProjects={onNavigateToProjects}
          onOpenProject={onOpenProject}
        />
        <Experience onNavigateToExperiences={onNavigateToExperiences} />
        <Contact />
      </main>
    </div>
  )
}

export default Home
