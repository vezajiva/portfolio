import { useCallback, useEffect, useRef, useState } from 'react'

const FULL_REST_TEXT = 'EZAJIVA'
const TOTAL_CHARS = 1 + FULL_REST_TEXT.length // 8 characters ("VEZAJIVA")

function Hero({
  typingTrigger = 1,
  isReturningToTop = false,
  onTypingComplete,
  onBrandClick,
}) {
  const heroNameRef = useRef(null)
  const dotRef = useRef(null)
  const restRef = useRef(null)
  const measureRef = useRef(null)
  const lowerLockupRef = useRef(null)

  const onTypingCompleteRef = useRef(onTypingComplete)
  const isReturningRef = useRef(isReturningToTop)
  const onBrandClickRef = useRef(onBrandClick)

  useEffect(() => {
    onTypingCompleteRef.current = onTypingComplete
  }, [onTypingComplete])

  useEffect(() => {
    isReturningRef.current = isReturningToTop
  }, [isReturningToTop])

  useEffect(() => {
    onBrandClickRef.current = onBrandClick
  }, [onBrandClick])

  const [typedCount, setTypedCount] = useState(() =>
    typeof window !== 'undefined' && window.scrollY > 20 ? TOTAL_CHARS : 0
  )
  const [isTypingFinished, setIsTypingFinished] = useState(() =>
    typeof window !== 'undefined' && window.scrollY > 20
  )
  const [isClickable, setIsClickable] = useState(false)
  const isClickableRef = useRef(false)
  const hasFinishedTypingRef = useRef(
    typeof window !== 'undefined' && window.scrollY > 20
  )

  const metricsRef = useRef({
    naturalLeft: 200,
    naturalTop: 300,
    subtitleTop: 440,
    targetNavLeft: 48,
    targetNavTop: 20,
    targetNavScale: 0.2,
    dockThreshold: 500,
  })

  const animRef = useRef({
    currentProgress: 0,
    targetProgress: 0,
    rafId: null,
  })

  // 1. Calculate trajectory metrics between viewport center and top-left navbar
  const updateMetrics = useCallback(() => {
    const vh = window.innerHeight || 800
    const vw =
      document.documentElement.clientWidth || window.innerWidth || 1280
    const measureEl = measureRef.current

    if (measureEl) {
      const heroWidth = measureEl.offsetWidth || 600
      const heroHeight = measureEl.offsetHeight || 120
      const heroFontSize =
        parseFloat(window.getComputedStyle(measureEl).fontSize) || 120

      const isSmallMobile = vw <= 480
      const isTabletOrMobile = vw <= 900

      const targetNavLeft = isSmallMobile ? 20 : isTabletOrMobile ? 28 : 48
      const targetNavTop = isTabletOrMobile ? 19 : 21
      const targetNavFontSize = isTabletOrMobile ? 22 : 26

      const subtitleHeight = lowerLockupRef.current?.offsetHeight || 34
      const lockupGap = isSmallMobile ? 16 : isTabletOrMobile ? 20 : 26
      const totalClusterHeight = heroHeight + lockupGap + subtitleHeight

      const naturalLeft = (vw - heroWidth) / 2
      const naturalTop = (vh - totalClusterHeight) / 2
      const subtitleTop = naturalTop + heroHeight + lockupGap
      const dockThreshold = vh * 0.65
      const targetNavScale = targetNavFontSize / heroFontSize

      if (lowerLockupRef.current) {
        lowerLockupRef.current.style.top = `${subtitleTop}px`
      }

      metricsRef.current = {
        naturalLeft,
        naturalTop,
        subtitleTop,
        targetNavLeft,
        targetNavTop,
        targetNavScale,
        dockThreshold,
      }
    }
  }, [])

  // 2. Direct DOM frame applier for buttery 60/120fps motion
  const applyProgress = useCallback((p) => {
    const {
      naturalLeft,
      naturalTop,
      targetNavLeft,
      targetNavTop,
      targetNavScale,
    } = metricsRef.current

    const currentX = naturalLeft + p * (targetNavLeft - naturalLeft)
    const currentY = naturalTop + p * (targetNavTop - naturalTop)
    const currentScale = 1 - p * (1 - targetNavScale)

    const restOpacity = Math.max(0, 1 - p * 2.8)
    const restX = -p * 18
    const dotOpacity = Math.min(1, Math.max(0, (p - 0.45) / 0.55))

    const ambientOpacity = Math.max(0, 1 - p * 3.4)
    const ambientY = -p * 18

    if (heroNameRef.current) {
      heroNameRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(${currentScale})`
    }

    if (restRef.current) {
      restRef.current.style.opacity = restOpacity
      restRef.current.style.transform = `translate3d(${restX}px, 0, 0)`
    }

    if (dotRef.current) {
      dotRef.current.style.opacity = dotOpacity
    }

    if (lowerLockupRef.current) {
      lowerLockupRef.current.style.opacity = ambientOpacity
      lowerLockupRef.current.style.transform = `translate3d(0, ${ambientY}px, 0)`
    }
  }, [])

  const runAnimLoopRef = useRef(null)

  const runAnimLoop = useCallback(() => {
    const anim = animRef.current
    const diff = anim.targetProgress - anim.currentProgress

    if (Math.abs(diff) > 0.0005) {
      anim.currentProgress += diff * 0.14
      applyProgress(anim.currentProgress)
      anim.rafId = requestAnimationFrame(runAnimLoopRef.current)
    } else {
      anim.currentProgress = anim.targetProgress
      applyProgress(anim.currentProgress)
      anim.rafId = null
    }

    const clickable = anim.currentProgress > 0.65
    if (isClickableRef.current !== clickable) {
      isClickableRef.current = clickable
      setIsClickable(clickable)
    }
  }, [applyProgress])

  useEffect(() => {
    runAnimLoopRef.current = runAnimLoop
  }, [runAnimLoop])

  useEffect(() => {
    updateMetrics()

    const handleResize = () => {
      updateMetrics()
      applyProgress(animRef.current.currentProgress)
    }

    const handleScroll = () => {
      if (isReturningRef.current) return

      const scrollY = window.scrollY
      if (scrollY > 20 && !hasFinishedTypingRef.current) {
        hasFinishedTypingRef.current = true
        setTypedCount(TOTAL_CHARS)
        setIsTypingFinished(true)
      }

      const { dockThreshold } = metricsRef.current
      const target = Math.min(1, Math.max(0, scrollY / (dockThreshold || 500)))
      const anim = animRef.current

      if (
        target === anim.targetProgress &&
        Math.abs(target - anim.currentProgress) <= 0.0005
      ) {
        return
      }

      anim.targetProgress = target

      if (!anim.rafId) {
        anim.rafId = requestAnimationFrame(runAnimLoopRef.current)
      }
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll, { passive: true })

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        updateMetrics()
        applyProgress(animRef.current.currentProgress)
      })
    }

    if (window.scrollY > 20) {
      const { dockThreshold } = metricsRef.current
      const target = Math.min(
        1,
        Math.max(0, window.scrollY / (dockThreshold || 500))
      )
      animRef.current.targetProgress = target
      animRef.current.currentProgress = target
      applyProgress(target)
    } else {
      applyProgress(0)
    }

    const anim = animRef.current
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      if (anim.rafId) {
        cancelAnimationFrame(anim.rafId)
      }
    }
  }, [applyProgress, updateMetrics])

  // Typewriter animation when at top of Hero
  useEffect(() => {
    if (window.scrollY > 20) {
      return
    }

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    let current = 0
    let intervalId = null
    let finishTimer = null

    const resetTimer = window.setTimeout(() => {
      if (window.scrollY > 20) {
        setTypedCount(TOTAL_CHARS)
        setIsTypingFinished(true)
        return
      }

      if (prefersReduced) {
        setTypedCount(TOTAL_CHARS)
        setIsTypingFinished(true)
        applyProgress(0)
        onTypingCompleteRef.current?.()
        return
      }

      setTypedCount(0)
      setIsTypingFinished(false)
      hasFinishedTypingRef.current = false

      animRef.current.targetProgress = 0
      animRef.current.currentProgress = 0
      applyProgress(0)

      intervalId = window.setInterval(() => {
        if (window.scrollY > 20) {
          window.clearInterval(intervalId)
          setTypedCount(TOTAL_CHARS)
          setIsTypingFinished(true)
          return
        }

        current += 1
        setTypedCount(current)

        if (current >= TOTAL_CHARS) {
          window.clearInterval(intervalId)
          finishTimer = window.setTimeout(() => {
            hasFinishedTypingRef.current = true
            setIsTypingFinished(true)
            onTypingCompleteRef.current?.()
          }, 280)
        }
      }, 130)
    }, 200)

    return () => {
      window.clearTimeout(resetTimer)
      if (intervalId) window.clearInterval(intervalId)
      if (finishTimer) window.clearTimeout(finishTimer)
    }
  }, [typingTrigger, applyProgress])

  const effectiveCount = isReturningToTop ? 0 : typedCount
  const vChar = effectiveCount >= 1 ? 'V' : ''
  const restChars =
    effectiveCount > 1 ? FULL_REST_TEXT.slice(0, effectiveCount - 1) : ''
  const showCursor = !isReturningToTop && !isTypingFinished

  const handleHeroClick = () => {
    if (isClickable && onBrandClickRef.current) {
      onBrandClickRef.current()
    }
  }

  const handleHeroKeyDown = (e) => {
    if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      onBrandClickRef.current?.()
    }
  }

  return (
    <section id="hero" className="hero-section" aria-label="Introduction">
      {/* Hidden reference element to measure full "VEZAJIVA" dimensions accurately */}
      <span
        ref={measureRef}
        className="hero-name hero-name-measure"
        aria-hidden="true"
      >
        VEZAJIVA
      </span>

      {/* Unified fixed identity mark: smoothly glides from center to navbar */}
      <h1
        ref={heroNameRef}
        className={`hero-name ${isClickable ? 'is-clickable' : ''}`}
        aria-label="VEZAJIVA"
        onClick={handleHeroClick}
        onKeyDown={handleHeroKeyDown}
        role={isClickable ? 'button' : undefined}
        tabIndex={isClickable ? 0 : undefined}
      >
        <span className="hero-name-v">
          {vChar}
          <span ref={dotRef} className="hero-name-dot" aria-hidden="true">
            .
          </span>
        </span>
        <span ref={restRef} className="hero-name-rest">
          {restChars}
        </span>
        <span
          className={`hero-typing-cursor ${showCursor ? 'is-active' : 'is-done'}`}
          aria-hidden="true"
        />
      </h1>

      {/* Centered Subtitle Beneath VEZAJIVA */}
      <div
        ref={lowerLockupRef}
        className={`hero-lower-lockup ${isTypingFinished ? 'is-revealed' : ''}`}
      >
        <div className="hero-lockup-inner">
          <p className="hero-whisper-line">
            Designing with <em className="hl-editorial-burgundy">intention.</em>{' '}
            Building with <span className="hl-inline-navy">curiosity.</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
