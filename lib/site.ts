export const resumeUrl = "/resume.pdf"

export const whatsappNumber = "18768645682"
export const whatsappLink = (text: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`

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
    label: "WhatsApp",
    href: whatsappLink("Hi Shamar, I saw your portfolio and would like to connect"),
  },
  {
    label: "Medium",
    href: "https://medium.com/@shamar.morrison2000",
  },
] as const
