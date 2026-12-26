"use client"

import { Button } from "@/components/ui/button"
import { whatsappLink } from "@/lib/site"
import { useWhatsappNumber } from "@/lib/use-whatsapp-number"
import { FaWhatsapp } from "react-icons/fa6"

/** Renders nothing unless the visitor is confirmed to be in Jamaica. */
export default function WhatsappButton({ text }: { text: string }) {
  const number = useWhatsappNumber()
  if (!number) return null

  return (
    <Button asChild variant="ghost" className="h-11 rounded-full border border-slate-700 text-slate-300 hover:border-teal-300/40 hover:bg-transparent hover:text-teal-300">
      <a href={whatsappLink(number, text)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in a new tab)" className="group/link">
        <FaWhatsapp aria-hidden="true" />
        WhatsApp
      </a>
    </Button>
  )
}
