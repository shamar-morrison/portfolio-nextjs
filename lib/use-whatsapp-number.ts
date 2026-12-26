"use client"

import { useEffect, useState } from "react"

// Shared so that every WhatsApp link on the site uses a single request.
let request: Promise<string | null> | undefined

const fetchNumber = async (): Promise<string | null> => {
  try {
    const response = await fetch("/api/whatsapp", { cache: "no-store" })
    if (!response.ok) return null
    const { number } = await response.json()
    return number ?? null
  } catch {
    return null
  }
}

/** The WhatsApp number for visitors confirmed to be in Jamaica, otherwise null. */
export function useWhatsappNumber() {
  const [number, setNumber] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    request ??= fetchNumber()
    request.then((value) => {
      if (mounted) setNumber(value)
    })
    return () => {
      mounted = false
    }
  }, [])

  return number
}
