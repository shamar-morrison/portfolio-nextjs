export const resumeUrl = "/resume.pdf"

export const emailAddress = "shamar.webdev@gmail.com"

// The number comes from /api/whatsapp, which only returns it to visitors in Jamaica.
export const whatsappLink = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`

export const socialLinks = [
  {
    label: "X",
    href: "https://twitter.com/theavgcoder",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shamar-morrison-7b641b364/",
  },
  {
    label: "GitHub",
    href: "https://github.com/shamar-morrison",
  },
  {
    label: "Medium",
    href: "https://medium.com/@shamar.morrison2000",
  },
  {
    label: "Email",
    href: `mailto:${emailAddress}`,
  },
] as const
