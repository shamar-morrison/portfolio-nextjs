"use client"

import { useEffect } from "react"

export function getHashTarget(hash: string): HTMLElement | null {
  if (!hash || hash.length <= 1) return null
  let id: string
  try {
    id = decodeURIComponent(hash.slice(1))
  } catch {
    return null
  }
  return document.getElementById(id)
}

export default function HashScroll() {
  useEffect(() => {
    if (!window.location.hash) return

    const scrollToHash = () => {
      const target = getHashTarget(window.location.hash)
      if (!target) return
      target.scrollIntoView({ behavior: "instant", block: "start" })
    }

    scrollToHash()

    let userScrolled = false
    const onUserIntent = () => {
      userScrolled = true
    }

    window.addEventListener("wheel", onUserIntent, { passive: true, once: true })
    window.addEventListener("touchstart", onUserIntent, { passive: true, once: true })
    window.addEventListener("keydown", onUserIntent, { passive: true, once: true })

    const raf = window.requestAnimationFrame(() => {
      if (!userScrolled) scrollToHash()
    })

    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled && !userScrolled) {
        scrollToHash()
      }
    })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(raf)
      window.removeEventListener("wheel", onUserIntent)
      window.removeEventListener("touchstart", onUserIntent)
      window.removeEventListener("keydown", onUserIntent)
    }
  }, [])

  return null
}
