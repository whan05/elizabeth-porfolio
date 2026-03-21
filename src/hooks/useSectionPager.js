import { useEffect, useRef } from 'react'
import { sectionNavItems } from '../content/siteContent'

function useSectionPager() {
  const isAnimatingRef = useRef(false)
  const releaseTimerRef = useRef(null)
  const wheelDeltaRef = useRef(0)
  const wheelResetTimerRef = useRef(null)

  useEffect(() => {
    const sections = sectionNavItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) {
      return undefined
    }

    const releaseLock = () => {
      if (releaseTimerRef.current) {
        window.clearTimeout(releaseTimerRef.current)
      }

      releaseTimerRef.current = window.setTimeout(() => {
        isAnimatingRef.current = false
        wheelDeltaRef.current = 0
      }, 950)
    }

    const getActiveIndex = () => {
      const probeLine = window.innerHeight * 0.42

      const currentIndex = sections.findIndex((section) => {
        const rect = section.getBoundingClientRect()

        return rect.top <= probeLine && rect.bottom >= probeLine
      })

      return currentIndex === -1 ? 0 : currentIndex
    }

    const scrollToIndex = (index) => {
      const target = sections[index]

      if (!target) {
        return
      }

      isAnimatingRef.current = true
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
      releaseLock()
    }

    const handleWheel = (event) => {
      if (window.innerWidth <= 1180) {
        return
      }

      if (isAnimatingRef.current) {
        event.preventDefault()
        return
      }

      wheelDeltaRef.current += event.deltaY

      if (wheelResetTimerRef.current) {
        window.clearTimeout(wheelResetTimerRef.current)
      }

      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelDeltaRef.current = 0
      }, 180)

      if (Math.abs(wheelDeltaRef.current) < 90) {
        event.preventDefault()
        return
      }

      const currentIndex = getActiveIndex()
      const direction = wheelDeltaRef.current > 0 ? 1 : -1
      const nextIndex = Math.max(0, Math.min(sections.length - 1, currentIndex + direction))

      if (nextIndex === currentIndex) {
        wheelDeltaRef.current = 0
        return
      }

      event.preventDefault()
      wheelDeltaRef.current = 0
      scrollToIndex(nextIndex)
    }

    const handleKeyDown = (event) => {
      if (window.innerWidth <= 1180 || isAnimatingRef.current) {
        return
      }

      if (!['ArrowDown', 'PageDown', 'ArrowUp', 'PageUp', 'Space'].includes(event.code)) {
        return
      }

      const currentIndex = getActiveIndex()
      const movingForward =
        event.code === 'ArrowDown' || event.code === 'PageDown' || event.code === 'Space'
      const nextIndex = Math.max(
        0,
        Math.min(sections.length - 1, currentIndex + (movingForward ? 1 : -1)),
      )

      if (nextIndex === currentIndex) {
        return
      }

      event.preventDefault()
      scrollToIndex(nextIndex)
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeyDown)

      if (releaseTimerRef.current) {
        window.clearTimeout(releaseTimerRef.current)
      }

      if (wheelResetTimerRef.current) {
        window.clearTimeout(wheelResetTimerRef.current)
      }
    }
  }, [])
}

export default useSectionPager
