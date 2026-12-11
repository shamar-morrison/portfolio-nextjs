import PortfolioLayout from "@/components/portfolio-layout"
import { Button } from "@/components/ui/button"
import { Card, CardHeader } from "@/components/ui/card"
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react"
import type { Metadata } from "next"

const headline = "Digital products. Built right."
const title = `${headline} | Shamar Morrison`
const description =
  "Shamar Morrison builds websites, web and mobile apps, and automations that help businesses work smarter and grow."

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
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Shamar Morrison, web and mobile engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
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
const emailHref = `mailto:shamar.webdev@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

const services = [
  { title: "Business websites", description: "Fast, mobile-friendly websites that make it easy for customers to find and contact you." },
  { title: "Custom web apps and dashboards", description: "Booking systems, member portals, admin tools and reporting." },
  { title: "Mobile apps", description: "Native and cross-platform apps for iOS and Android." },
  { title: "Booking and management platforms", description: "Scheduling, payments, invoicing and access control for service businesses." },
  { title: "AI features", description: "Voice assistants, chatbots and automations built into your product." },
  { title: "Maintenance and improvements", description: "Fixes and updates for existing websites and apps." },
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

const sectionHeading = "mb-4 text-sm font-bold uppercase tracking-widest text-slate-200"
const cardSurface = "rounded-md border-slate-700 bg-slate-800/50 shadow-none"

function EmailButton() {
  return (
    <Button asChild variant="ghost" className="h-11 rounded-full bg-teal-400/10 text-teal-300 hover:bg-teal-400/20 hover:text-teal-300">
      <a href={emailHref} className="group/link">
        <Mail aria-hidden="true" />
        Let&apos;s work together
        <ArrowUpRight
          aria-hidden="true"
          className="transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
        />
      </a>
    </Button>
  )
}

export default function ServicesPage() {
  return (
    <PortfolioLayout page="services">
      <section aria-labelledby="services-title" className="pb-14 pt-24 lg:pt-0">
        <h1 id="services-title" className="text-balance text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          {headline}
        </h1>
        <p className="mt-4 max-w-lg leading-normal text-slate-400">
          I build digital solutions that help businesses work smarter and grow.
        </p>
        <div className="mt-8">
          <EmailButton />
        </div>
      </section>

      <section aria-labelledby="service-offerings" className="pb-14">
        <h2 id="service-offerings" className={sectionHeading}>Services</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {services.map(({ title, description }) => (
            <li key={title}>
              <Card className={`${cardSurface} h-full`}>
                <CardHeader className="p-4 sm:p-5">
                  <h3 className="font-medium leading-snug text-slate-200">{title}</h3>
                  <p className="text-sm leading-normal text-slate-400">{description}</p>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-it-works" className="pb-14">
        <h2 id="how-it-works" className={sectionHeading}>How it works</h2>
        <ol className="divide-y divide-slate-700/80 border-y border-slate-700/80">
          {steps.map(({ title, description }, index) => (
            <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-4">
              <span aria-hidden="true" className="pt-0.5 text-sm font-medium tabular-nums text-teal-300">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-medium leading-snug text-slate-200">{title}</h3>
                <p className="mt-1 text-sm leading-normal text-slate-400">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq" className="pb-14">
        <h2 id="faq" className={sectionHeading}>FAQ</h2>
        <div className="space-y-2">
          {faqs.map(({ question, answer }) => (
            <details key={question} name="services-faq" className={`group border ${cardSurface}`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md p-4 text-sm font-medium text-slate-200 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
              </summary>
              <p className="px-4 pb-4 text-sm leading-normal text-slate-400">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="project-in-mind" className="border-t border-slate-700/80 pt-8">
        <h2 id="project-in-mind" className="text-2xl font-bold tracking-tight text-slate-200 sm:text-3xl">
          Have a project in mind
        </h2>
        <p className="mt-3 text-slate-400">Tell me what you need and I will reply with next steps.</p>
        <div className="mt-6">
          <EmailButton />
        </div>
      </section>
    </PortfolioLayout>
  )
}
