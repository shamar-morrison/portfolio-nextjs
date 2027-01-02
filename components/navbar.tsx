"use client"

import { resumeUrl } from "@/lib/site"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { BlurIn, StaggerGroup } from "./blur-in"
import SocialLinks from "./social-links"

const sectionLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
] as const

const navLinks = [...sectionLinks, { href: "/services", label: "Services" }] as const
const mobileLink = "inline-flex h-12 items-center text-[10px] font-bold uppercase tracking-wide transition-colors duration-150 focus-visible:text-primary focus-visible:outline-none min-[360px]:text-[11px] min-[360px]:tracking-wider sm:text-xs"

type SectionHref = (typeof sectionLinks)[number]["href"]

const Navbar = ({ page = "home" }: { page?: "home" | "services" }) => {
  const isHome = page === "home"
  const [activeSection, setActiveSection] = useState<SectionHref>("#about")

  useEffect(() => {
    if (!isHome) return

    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight

      // Guarantee #projects is active when reaching the bottom of the page
      if (windowHeight + scrollY >= documentHeight - 50) {
        setActiveSection("#projects")
        return
      }

      // Guarantee #about is active when near the top of the page (Hero / top of About)
      if (scrollY < 150) {
        setActiveSection("#about")
        return
      }

      // Offset from top of viewport for activating sections (accounting for header)
      const offset = 200

      const sections = sectionLinks
        .map(({ href }) => {
          const el = document.querySelector<HTMLElement>(href)
          return el ? { href, top: el.getBoundingClientRect().top } : null
        })
        .filter((s): s is { href: SectionHref; top: number } => s !== null)

      let currentSection: SectionHref = sectionLinks[0].href
      for (const section of sections) {
        if (section.top <= offset) {
          currentSection = section.href
        }
      }

      setActiveSection(currentSection)
    }

    const isSectionHref = (value: string): value is SectionHref =>
      sectionLinks.some(({ href }) => href === value)

    const syncFromHash = () => {
      if (isSectionHref(window.location.hash)) {
        setActiveSection(window.location.hash)
        return
      }
      handleScroll()
    }

    syncFromHash()
    const raf = window.requestAnimationFrame(() => {
      if (!isSectionHref(window.location.hash)) {
        handleScroll()
      }
    })

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll, { passive: true })
    window.addEventListener("hashchange", syncFromHash)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
      window.removeEventListener("hashchange", syncFromHash)
    }
  }, [isHome])

  const linkProps = (href: (typeof navLinks)[number]["href"]) => ({
    href: href === "/services" || isHome ? href : `/${href}`,
    "aria-current": href === "/services"
      ? (isHome ? undefined : "page" as const)
      : (isHome && activeSection === href ? "location" as const : undefined),
  })

  const desktopSectionLink = ({ href, label }: (typeof navLinks)[number]) => {
    const props = linkProps(href)
    const isActive = !!props["aria-current"]
    const NavLink = href === "/services" ? Link : "a"
    return (
      <NavLink
        {...props}
        className="group flex items-center py-3 focus-visible:outline-none"
      >
        <span
          aria-hidden="true"
          className={`mr-4 h-px transition-all motion-reduce:transition-none group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 ${
            isActive ? "w-16 bg-slate-200" : "w-8 bg-slate-600"
          }`}
        />
        <span
          className={`text-xs font-bold uppercase tracking-widest transition-colors duration-150 ${
            isActive
              ? "text-slate-200"
              : "text-slate-400 group-hover:text-slate-200 group-focus-visible:text-slate-200"
          }`}
        >
          {label}
        </span>
      </NavLink>
    )
  }

  return (
    <>
      <StaggerGroup as="header" animate={isHome} className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[48%] lg:self-start lg:flex-col lg:py-24 lg:[@media(max-height:740px)]:py-12 lg:[@media(max-height:560px)]:static lg:[@media(max-height:560px)]:h-auto">
        <div>
          <BlurIn as={isHome ? "h1" : "p"} className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
            <a href="/">Shamar Morrison</a>
          </BlurIn>
          <BlurIn as={isHome ? "h2" : "p"} className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
            Web &amp; Mobile Engineer
          </BlurIn>
          <BlurIn as="p" className="mt-4 max-w-xs leading-normal text-slate-400">
            I build modern, responsive, and user-friendly applications for web and mobile.
          </BlurIn>

          <nav className="mt-16 w-max [@media(max-height:740px)]:mt-8" aria-label="Main navigation">
            <ul>
              {navLinks.map((link) => <BlurIn as="li" key={link.href}>{desktopSectionLink(link)}</BlurIn>)}
              <BlurIn as="li">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center py-3 focus-visible:outline-none"
                >
                  <span
                    aria-hidden="true"
                    className="mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"
                  />
                  <span className="inline-flex items-baseline text-xs font-bold uppercase tracking-widest text-slate-400 transition-colors duration-150 group-hover:text-slate-200 group-focus-visible:text-slate-200">
                    Résumé
                    <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-[4px] transition-transform motion-reduce:transition-none" aria-hidden="true" />
                  </span>
                </a>
              </BlurIn>
            </ul>
          </nav>
        </div>

        <SocialLinks className="ml-1 mt-auto flex items-center [@media(max-height:560px)]:mt-8" />
      </StaggerGroup>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-700/80 bg-slate-900/90 px-3 backdrop-blur-md min-[360px]:px-4 lg:hidden">
        <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between gap-2 min-[360px]:gap-3">
          <a
            href="/"
            className="text-base font-bold tracking-tight text-slate-200 focus-visible:outline-none focus-visible:text-[#64ffda]"
          >
            Shamar
          </a>
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-2 min-[360px]:gap-3 sm:gap-4">
              {navLinks.map(({ href, label }) => {
                const props = linkProps(href)
                const isActive = !!props["aria-current"]
                const NavLink = href === "/services" ? Link : "a"

                return (
                  <li key={href}>
                    <NavLink
                      {...props}
                      className={`${mobileLink} ${
                        isActive ? "text-slate-200" : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {label}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Navbar
