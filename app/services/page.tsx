import { BlurIn } from "@/components/blur-in"
import PortfolioLayout from "@/components/portfolio-layout"
import ProjectCard, { type ProjectProps } from "@/components/project-card"
import { Button } from "@/components/ui/button"
import { whatsappLink } from "@/lib/site"
import { ArrowRight, ArrowUpRight, ChevronDown, Mail } from "lucide-react"
import type { Metadata } from "next"
import { FaWhatsapp } from "react-icons/fa6"

const headline = "Websites and apps for growing businesses"
const intro =
  "From a business website live in 3–5 days to custom web and mobile apps. I work with clients worldwide."
const title = `${headline} | Shamar Morrison`
const description = `${intro} Fixed quotes, regular updates and support after launch.`
const ogImage = {
  url: "/og-services.png",
  width: 1200,
  height: 630,
  alt: "Websites and apps for growing businesses, by Shamar Morrison",
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Shamar Portfolio",
    url: "/services",
    title,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
    creator: "@theavgcoder",
    site: "@theavgcoder",
  },
}

const emailSubject = "Project inquiry"
const emailBody = [
  "Hi Shamar,",
  "I saw your services page and would like to discuss a project.",
  "",
  "Business name:",
  "What I’d like to build or improve:",
  "Current website or app, if any:",
  "Target launch date, if known:",
  "",
  "Thanks,",
  "[Your name]",
].join("\r\n")
const whatsappHref = whatsappLink("Hi Shamar, I saw your services page and would like to discuss a project.")
const emailHref = `mailto:shamar.webdev@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

const services = [
  { title: "Business websites", description: "Fast, mobile-friendly websites that make it easy for customers to find and contact you." },
  { title: "Custom web apps and dashboards", description: "Booking systems, member portals, admin tools and reporting." },
  { title: "Mobile apps", description: "Native and cross-platform apps for iOS and Android." },
  { title: "Booking and management platforms", description: "Scheduling, payments, invoicing and access control for service businesses." },
  { title: "AI features", description: "Voice assistants, chatbots and automations built into your product." },
  { title: "Maintenance and improvements", description: "Fixes and updates for existing websites and apps." },
]

const work: (ProjectProps & { tagsLabel: string })[] = [
  {
    title: "Evolutionz · Gym management platform",
    description:
      "A management app for an active gym client: payments, revenue reports, trainer scheduling and door access control. Invoices go out automatically, so billing no longer takes manual work.",
    technologies: ["Web app", "Client project"],
    tagsLabel: "Project type",
    imageUrl: "/evo.png",
    categories: [],
  },
  {
    title: "ShowSeek · Movie & TV tracker",
    description:
      "A mobile app I designed and built on my own. It reached the top 3 in its category on Google Play in Brazil and is available in Portuguese, Italian and Turkish.",
    technologies: ["Mobile app"],
    tagsLabel: "Project type",
    liveUrl: "https://show-seek.app/",
    imageUrl: "/showseek-mobile.png",
    categories: [],
  },
  {
    title: "Ask the Handbook · AI document Q&A",
    description:
      "A demo that answers staff questions from a company handbook and highlights the exact lines it used. If the handbook doesn’t cover something, it says so instead of guessing.",
    technologies: ["Web app", "AI feature"],
    tagsLabel: "Project type",
    liveUrl: "https://handbook-ai.shamar-webdev.workers.dev",
    imageUrl: "/ask-the-handbook.webp",
    categories: [],
  },
]

const pricing = [
  { title: "Business website", description: "Mobile-friendly and usually live in 3–5 days.", price: "$600" },
  { title: "Custom web app or dashboard", description: "Booking systems, portals, admin tools and reporting.", price: "$1,200" },
  { title: "Mobile app", description: "For iOS and Android.", price: "$1,700" },
  { title: "Maintenance and support", description: "Updates, fixes and small changes after launch.", price: "$150", per: "/month" },
]

const steps = [
  { title: "Free call", description: "We talk through your idea and goals." },
  { title: "Plan and quote", description: "You get a clear scope, timeline and fixed price." },
  { title: "Build", description: "I share regular updates and a preview link you can test." },
  { title: "Launch and support", description: "I deploy it and stay available for fixes and changes." },
]

const faqs = [
  {
    question: "What should I include in my first email?",
    answer: "A short description of what you want to build or improve is enough. If you have an existing site or app, or a target launch date, include those too.",
  },
  {
    question: "How long does a project take?",
    answer: "Most business websites take 3 to 5 days. For apps, the timeline depends on scope and comes with your quote.",
  },
  {
    question: "Can you fix or improve my existing site or app?",
    answer: "Yes, I can take over existing projects.",
  },
  {
    question: "Will I be able to update content myself?",
    answer: "If you’d like to edit the website yourself, I can add a content management system (CMS) as part of the project.",
  },
]

const section = "pb-16 lg:pb-24"
const sectionHeading = "mb-6 text-sm font-bold uppercase tracking-widest text-slate-200"
const dividedList = "divide-y divide-slate-700/60 border-y border-slate-700/60"

const arrowNudge =
  "transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"

function ContactButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild variant="ghost" className="h-11 rounded-full bg-teal-400/10 text-teal-300 hover:bg-teal-400/20 hover:text-teal-300">
        <a href={emailHref} className="group/link">
          <Mail aria-hidden="true" />
          Let&apos;s work together
          <ArrowUpRight aria-hidden="true" className={arrowNudge} />
        </a>
      </Button>
      <Button asChild variant="ghost" className="h-11 rounded-full border border-slate-700 text-slate-300 hover:border-teal-300/40 hover:bg-transparent hover:text-teal-300">
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in a new tab)" className="group/link">
          <FaWhatsapp aria-hidden="true" />
          WhatsApp
        </a>
      </Button>
    </div>
  )
}

export default function ServicesPage() {
  return (
    <PortfolioLayout page="services">
      <section aria-labelledby="services-title" className={`${section} pt-24 lg:pt-0`}>
        <BlurIn as="h1" id="services-title" className="text-balance text-2xl font-semibold tracking-tight text-slate-200">
          {headline}
        </BlurIn>
        <BlurIn as="p" className="mt-4 max-w-lg leading-normal text-slate-400">
          {intro}
        </BlurIn>
        <BlurIn className="mt-8">
          <ContactButtons />
        </BlurIn>
      </section>

      <section aria-labelledby="service-offerings" className={section}>
        <BlurIn as="h2" id="service-offerings" className={sectionHeading}>Services</BlurIn>
        <ul className="group/list">
          {services.map(({ title, description }) => (
            <BlurIn as="li" key={title} className="mb-10 last:mb-0">
              <div className="group relative transition-all motion-reduce:transition-none lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div
                  aria-hidden="true"
                  className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"
                />
                <div className="relative z-10">
                  <h3 className="font-medium leading-snug text-slate-200">{title}</h3>
                  <p className="mt-2 text-sm leading-normal text-slate-400">{description}</p>
                </div>
              </div>
            </BlurIn>
          ))}
        </ul>
      </section>

      <section aria-labelledby="selected-work" className={section}>
        <BlurIn as="h2" id="selected-work" className={sectionHeading}>Selected work</BlurIn>
        <ul className="group/list">
          {work.map((project) => (
            <BlurIn as="li" key={project.title} className="mb-12">
              <ProjectCard {...project} />
            </BlurIn>
          ))}
        </ul>
        <BlurIn>
          <a
            href="/#projects"
            className="group/link inline-flex items-center font-semibold leading-tight text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none"
          >
            See All Projects
            <ArrowRight aria-hidden="true" className="ml-1 h-4 w-4 shrink-0 transition-transform group-hover/link:translate-x-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none" />
          </a>
        </BlurIn>
      </section>

      <section aria-labelledby="pricing" className={section}>
        <BlurIn as="h2" id="pricing" className={sectionHeading}>Pricing</BlurIn>
        <BlurIn as="p" className="mb-6 max-w-lg text-sm leading-normal text-slate-400">
          Starting prices in US dollars. After a free call, you get a fixed quote for your project.
        </BlurIn>
        <ul className={dividedList}>
          {pricing.map(({ title, description, price, per }) => (
            <BlurIn as="li" key={title} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 py-4">
              <div>
                <h3 className="font-medium leading-snug text-slate-200">{title}</h3>
                <p className="mt-1 text-sm leading-normal text-slate-400">{description}</p>
              </div>
              <p className="whitespace-nowrap text-right">
                <span className="mr-1.5 text-xs font-medium uppercase tracking-wide text-slate-500">From</span>
                <span className="font-medium text-teal-300">{price}</span>
                {per && <span className="text-sm text-slate-400">{per}</span>}
              </p>
            </BlurIn>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-it-works" className={section}>
        <BlurIn as="h2" id="how-it-works" className={sectionHeading}>How it works</BlurIn>
        <ol className={dividedList}>
          {steps.map(({ title, description }, index) => (
            <BlurIn as="li" key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-4">
              <span aria-hidden="true" className="pt-0.5 text-sm font-medium tabular-nums text-teal-300">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-medium leading-snug text-slate-200">{title}</h3>
                <p className="mt-1 text-sm leading-normal text-slate-400">{description}</p>
              </div>
            </BlurIn>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq" className={section}>
        <BlurIn as="h2" id="faq" className={sectionHeading}>FAQ</BlurIn>
        <div className={dividedList}>
          {faqs.map(({ question, answer }) => (
            <BlurIn key={question}>
              <details name="services-faq" className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium leading-snug text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="max-w-xl pb-4 text-sm leading-normal text-slate-400">{answer}</p>
              </details>
            </BlurIn>
          ))}
        </div>
      </section>

      <section aria-labelledby="project-in-mind" className="pb-16 lg:pb-0">
        <BlurIn as="h2" id="project-in-mind" className="text-lg font-semibold tracking-tight text-slate-200">
          Have a project in mind?
        </BlurIn>
        <BlurIn as="p" className="mt-2 text-slate-400">Tell me what you need and I will reply with next steps.</BlurIn>
        <BlurIn className="mt-6">
          <ContactButtons />
        </BlurIn>
      </section>
    </PortfolioLayout>
  )
}
