import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Home from './pages/Home'
import AllProjects from './pages/AllProjects'
import AllExperiences from './pages/AllExperiences'
import ProjectDetail from './pages/ProjectDetail'
import { getProjectBySlug } from './data/projectsData'
import './App.css'

function App() {
  const parseRoute = () => {
    if (typeof window === 'undefined') {
      return { page: 'home', projectId: null }
    }
    const path = window.location.pathname
    const hash = window.location.hash

    if (path.startsWith('/project/')) {
      const slug = path.replace('/project/', '').replace(/\/$/, '')
      return { page: 'detail', projectId: slug }
    }

    if (path === '/projects' || hash === '#projects-archive') {
      return { page: 'projects', projectId: null }
    }

    if (path === '/experiences' || hash === '#experiences-archive') {
      return { page: 'experiences', projectId: null }
    }

    return { page: 'home', projectId: null }
  }

  const [route, setRoute] = useState(parseRoute)
  const [isReturningFade, setIsReturningFade] = useState(false)

  // Pending scroll position to apply synchronously in useLayoutEffect before paint
  const pendingScrollYRef = useRef(null)

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    const handleNavigation = (e) => {
      const current = parseRoute()
      const savedScroll = e?.state?.scrollY

      if (e?.type === 'popstate' && typeof savedScroll === 'number') {
        pendingScrollYRef.current = savedScroll
        setIsReturningFade(true)
      } else if (current.page === 'home') {
        const hash = window.location.hash.replace('#', '')
        if (hash && ['about', 'project', 'experience', 'contact'].includes(hash)) {
          setRoute(current)
          setTimeout(() => {
            const el = document.getElementById(hash)
            if (el) {
              const navbarHeight = 72
              const targetY = el.getBoundingClientRect().top + window.scrollY - navbarHeight
              window.scrollTo({
                top: Math.max(0, targetY),
                behavior: 'smooth',
              })
            }
          }, 20)
          return
        }
      } else {
        pendingScrollYRef.current = 0
        setIsReturningFade(false)
      }

      setRoute(current)
    }

    window.addEventListener('popstate', handleNavigation)
    window.addEventListener('hashchange', handleNavigation)
    return () => {
      window.removeEventListener('popstate', handleNavigation)
      window.removeEventListener('hashchange', handleNavigation)
    }
  }, [])

  // Apply restored scroll position synchronously before browser paint to avoid dragging from top/Hero
  useLayoutEffect(() => {
    if (pendingScrollYRef.current !== null) {
      const y = pendingScrollYRef.current
      pendingScrollYRef.current = null
      window.scrollTo({ top: y, left: 0, behavior: 'instant' })
    }
  }, [route])

  const saveCurrentScrollToHistory = () => {
    const currentState = window.history.state || {}
    window.history.replaceState(
      { ...currentState, scrollY: window.scrollY },
      '',
      window.location.href
    )
  }

  const handleNavigateToProjects = () => {
    saveCurrentScrollToHistory()
    pendingScrollYRef.current = 0
    setIsReturningFade(false)
    window.history.pushState(
      { fromApp: true, prevPage: route.page, scrollY: 0 },
      '',
      '/projects'
    )
    setRoute({ page: 'projects', projectId: null })
  }

  const handleNavigateToExperiences = () => {
    saveCurrentScrollToHistory()
    pendingScrollYRef.current = 0
    setIsReturningFade(false)
    window.history.pushState(
      { fromApp: true, prevPage: route.page, scrollY: 0 },
      '',
      '/experiences'
    )
    setRoute({ page: 'experiences', projectId: null })
  }

  const handleOpenProject = (projectId) => {
    saveCurrentScrollToHistory()
    pendingScrollYRef.current = 0
    setIsReturningFade(false)
    window.history.pushState(
      { fromApp: true, prevPage: route.page, scrollY: 0 },
      '',
      `/project/${projectId}`
    )
    setRoute({ page: 'detail', projectId })
  }

  const handleBackToPrevious = () => {
    if (window.history.state?.fromApp || window.history.length > 1) {
      window.history.back()
    } else {
      pendingScrollYRef.current = 0
      setIsReturningFade(true)
      window.history.pushState(null, '', '/')
      setRoute({ page: 'home', projectId: null })
    }
  }

  if (route.page === 'detail') {
    const project = getProjectBySlug(route.projectId)
    return (
      <>
        <div className="ambient-grain" aria-hidden="true" />
        <ProjectDetail
          project={project}
          onBack={handleBackToPrevious}
          onOpenProject={handleOpenProject}
        />
      </>
    )
  }

  if (route.page === 'projects') {
    return (
      <>
        <div className="ambient-grain" aria-hidden="true" />
        <AllProjects
          onBack={handleBackToPrevious}
          onOpenProject={handleOpenProject}
        />
      </>
    )
  }

  if (route.page === 'experiences') {
    return (
      <>
        <div className="ambient-grain" aria-hidden="true" />
        <AllExperiences
          onBack={handleBackToPrevious}
        />
      </>
    )
  }

  return (
    <div className={isReturningFade ? 'route-fade-in' : undefined}>
      <div className="ambient-grain" aria-hidden="true" />
      <Home
        onNavigateToProjects={handleNavigateToProjects}
        onOpenProject={handleOpenProject}
        onNavigateToExperiences={handleNavigateToExperiences}
      />
    </div>
  )
}

export default App
