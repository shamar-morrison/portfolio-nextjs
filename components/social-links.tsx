"use client"

import { socialLinks, whatsappLink } from "@/lib/site"
import { useWhatsappNumber } from "@/lib/use-whatsapp-number"
import {
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaMedium,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6"
import { BlurIn } from "./blur-in"

const socialIcons = {
  X: FaXTwitter,
  LinkedIn: FaLinkedinIn,
  GitHub: FaGithub,
  Medium: FaMedium,
  Email: FaEnvelope,
  WhatsApp: FaWhatsapp,
}

interface SocialLinksProps {
  className?: string
}

const SocialLinks = ({ className }: SocialLinksProps) => {
  const whatsappNumber = useWhatsappNumber()
  const links = [
    ...socialLinks,
    ...(whatsappNumber
      ? [
          {
            label: "WhatsApp" as const,
            href: whatsappLink(whatsappNumber, "Hi Shamar, I saw your portfolio and would like to connect"),
          },
        ]
      : []),
  ]

  return (
    <ul className={className} aria-label="Social media">
      {links.map(({ label, href }) => {
        const Icon = socialIcons[label]
        const newTab = label !== "Email"

        return (
          <BlurIn as="li" key={label} className="mr-5 shrink-0 text-xs last:mr-0">
            <a
              href={href}
              target={newTab ? "_blank" : undefined}
              rel={newTab ? "noopener noreferrer" : undefined}
              aria-label={newTab ? `${label} (opens in a new tab)` : label}
              title={label}
              className="block text-slate-400 transition-colors duration-150 hover:text-[#64ffda] focus-visible:outline-none focus-visible:text-[#64ffda]"
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </a>
          </BlurIn>
        )
      })}
    </ul>
  )
}

export default SocialLinks
