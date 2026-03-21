import { useEffect } from 'react'

function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    if (!elements.length) {
      return undefined
    }

    const showIfInView = (element) => {
      const rect = element.getBoundingClientRect()
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight

      if (rect.top < viewportHeight * 0.9 && rect.bottom > 0) {
        element.classList.add('is-visible')
        return true
      }

      return false
    }

    elements.forEach((element) => {
      showIfInView(element)
    })

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -5% 0px',
      },
    )

    elements.forEach((element) => {
      if (!element.classList.contains('is-visible')) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])
}

export default useScrollReveal
