import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ProjectsSection from "@/components/projects-section"
import PortfolioLayout from "@/components/portfolio-layout"

export default function Home() {
  return (
    <PortfolioLayout>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
    </PortfolioLayout>
  )
}
