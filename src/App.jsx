import { useEffect, useRef, useState } from 'react'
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

  // Track the scroll position before leaving Home
  const lastScrollYRef = useRef(0)
  const lastSourceRef = useRef('general')

  useEffect(() => {
    const handleNavigation = (e) => {
      const current = parseRoute()
      setRoute(current)

      if (current.page === 'home') {
        const hash = window.location.hash.replace('#', '')
        if (hash && ['about', 'project', 'experience', 'contact'].includes(hash)) {
          const el = document.getElementById(hash)
          if (el) {
            const navbarHeight = 72
            const targetY = el.getBoundingClientRect().top + window.scrollY - navbarHeight
            window.scrollTo({
              top: Math.max(0, targetY),
              behavior: 'smooth',
            })
          }
          return
        }

        // Only restore previous scroll position on popstate when navigating back from an archive/detail page
        if (e?.type === 'popstate' && (e?.state?.fromApp || e?.state?.source)) {
          const savedScroll = e?.state?.scrollY ?? lastScrollYRef.current
          const source = e?.state?.source ?? lastSourceRef.current
          setTimeout(() => {
            if (savedScroll > 0) {
              window.scrollTo({ top: savedScroll, behavior: 'smooth' })
            } else {
              const targetId = source === 'experiences' ? 'experience' : 'project'
              const el = document.getElementById(targetId)
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' })
              }
            }
          }, 50)
        }
      } else {
        window.scrollTo(0, 0)
      }
    }

    window.addEventListener('popstate', handleNavigation)
    window.addEventListener('hashchange', handleNavigation)
    return () => {
      window.removeEventListener('popstate', handleNavigation)
      window.removeEventListener('hashchange', handleNavigation)
    }
  }, [])

  const handleNavigateToProjects = () => {
    lastScrollYRef.current = window.scrollY
    lastSourceRef.current = 'projects'
    window.history.pushState(
      { fromApp: true, prevPage: route.page, scrollY: window.scrollY, source: 'projects' },
      '',
      '/projects'
    )
    setRoute({ page: 'projects', projectId: null })
    window.scrollTo(0, 0)
  }

  const handleNavigateToExperiences = () => {
    lastScrollYRef.current = window.scrollY
    lastSourceRef.current = 'experiences'
    window.history.pushState(
      { fromApp: true, prevPage: route.page, scrollY: window.scrollY, source: 'experiences' },
      '',
      '/experiences'
    )
    setRoute({ page: 'experiences', projectId: null })
    window.scrollTo(0, 0)
  }

  const handleOpenProject = (projectId) => {
    if (route.page === 'home') {
      lastScrollYRef.current = window.scrollY
      lastSourceRef.current = 'project-detail'
    }
    window.history.pushState(
      { fromApp: true, prevPage: route.page, scrollY: window.scrollY, source: 'project-detail' },
      '',
      `/project/${projectId}`
    )
    setRoute({ page: 'detail', projectId })
    window.scrollTo(0, 0)
  }

  const handleBackToPrevious = () => {
    if (window.history.state?.fromApp || window.history.length > 1) {
      window.history.back()
    } else {
      window.history.pushState(null, '', '/')
      setRoute({ page: 'home', projectId: null })
      const targetScroll = lastScrollYRef.current || 0
      setTimeout(() => {
        if (targetScroll > 0) {
          window.scrollTo({ top: targetScroll, behavior: 'smooth' })
        } else {
          const targetId = lastSourceRef.current === 'experiences' ? 'experience' : 'project'
          const el = document.getElementById(targetId)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' })
          } else {
            window.scrollTo(0, 0)
          }
        }
      }, 50)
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
    <>
      <div className="ambient-grain" aria-hidden="true" />
      <Home
        onNavigateToProjects={handleNavigateToProjects}
        onOpenProject={handleOpenProject}
        onNavigateToExperiences={handleNavigateToExperiences}
      />
    </>
  )
}

export default App
