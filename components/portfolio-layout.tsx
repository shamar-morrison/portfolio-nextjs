import type { ReactNode } from "react"
import { StaggerGroup } from "./blur-in"
import CursorSpotlight from "./cursor-spotlight"
import HashScroll from "./hash-scroll"
import Navbar from "./navbar"

export default function PortfolioLayout({
  children,
  page = "home",
}: {
  children: ReactNode
  page?: "home" | "services"
}) {
  return (
    <div className="relative min-h-screen bg-slate-900">
      <HashScroll />
      <CursorSpotlight />
      <div className="relative z-10 mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Navbar page={page} />

          <StaggerGroup as="main" id="content" animate={page === "home"} className="lg:w-[52%] lg:py-24">
            {children}
          </StaggerGroup>
        </div>
      </div>
    </div>
  )
}
