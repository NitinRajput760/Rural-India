import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 })
    const viewport = document.getElementById("app-scroll-viewport")
    if (viewport) {
      viewport.scrollTo({ top: 0, left: 0, behavior: "instant" })
    }
  }, [pathname])

  return null
}
