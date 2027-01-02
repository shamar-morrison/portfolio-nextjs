import { BlurIn } from "./blur-in"
import SocialLinks from "./social-links"

const HeroSection = () => {
  return (
    <div id="hero" className="scroll-mt-20 lg:scroll-mt-24">
      <section className="relative z-10 pb-14 pt-24 lg:hidden">
        <BlurIn as="h1" className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          Shamar Morrison
        </BlurIn>
        <BlurIn as="h2" className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          Web &amp; Mobile Engineer
        </BlurIn>
        <BlurIn as="p" className="mt-4 max-w-xs leading-normal text-slate-400">
          I build modern, responsive, and user-friendly applications using
          various technologies.
        </BlurIn>
        <SocialLinks className="ml-1 mt-8 flex items-center" />
      </section>
    </div>
  )
}

export default HeroSection
