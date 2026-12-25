import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/Footer'
import { CtaBand, LightBody, PageHero, SectionTitle, Tags } from '../components/Section'
import { type IconName } from '../components/Icon'
import { MiniWindow } from '../components/MiniWindow'
import { useReveal } from '../lib/useReveal'

const FILTERS = ['All', 'AI', 'Automation', 'Ecommerce', 'Luxury Brands', 'Corporate'] as const
type Filter = (typeof FILTERS)[number]

type Project = {
  name: string
  kicker: string
  desc: string
  tags: string[]
  icon: IconName
  bg: 'night' | 'ice' | 'royal'
  categories: Filter[]
  /** Screenshot from public/projects. Without one, the card shows a drawn placeholder window. */
  shot?: { file: string; width: number; height: number; alt: string }
}

const PROJECTS: Project[] = [
  { name: 'Gemraksha', kicker: 'Luxury ecommerce', desc: 'Premium store for high-value luxury products.', tags: ['Ecommerce', 'Luxury Retail'], icon: 'gem', bg: 'night', categories: ['Ecommerce', 'Luxury Brands'], shot: { file: 'gemraksha', width: 885, height: 690, alt: 'Gemraksha online store home page with certified gemstones' } },
  { name: 'MindScan', kicker: 'AI · Computer vision', desc: 'AI that reads emotional patterns and visual behaviour.', tags: ['AI', 'Emotion Recognition'], icon: 'star', bg: 'ice', categories: ['AI'], shot: { file: 'mindscan', width: 960, height: 600, alt: 'MindScan home page: Understand Your Mind, Begin Your Journey' } },
  { name: 'Restaurant CRM + WhatsApp Bot', kicker: 'CRM · Automation', desc: 'Orders, customers and follow-ups on autopilot.', tags: ['CRM', 'WhatsApp'], icon: 'chat', bg: 'royal', categories: ['Automation'], shot: { file: 'restaurant-crm', width: 824, height: 446, alt: 'Restaurant CRM dashboard with visits, ratings and customer retention' } },
  { name: 'P_AACRS', kicker: 'Enterprise AI', desc: 'AI-assisted workflows for complex organisations.', tags: ['Automation', 'Government Systems'], icon: 'shield', bg: 'night', categories: ['AI', 'Automation'], shot: { file: 'p-aacrs', width: 960, height: 680, alt: 'P_AACRS welcome screen with the Kamareddy Police emblem' } },
  { name: 'KDL Balaji', kicker: 'Commerce infrastructure', desc: 'Systems for operations and product distribution.', tags: ['Commerce', 'Operations'], icon: 'truck', bg: 'ice', categories: ['Ecommerce'], shot: { file: 'kdl-balaji', width: 480, height: 1038, alt: 'KDL Balaji mobile store: Evoking the Infinite' } },
  { name: 'Dharaam', kicker: 'Scalable ecommerce', desc: 'A retail platform built to grow without breaking.', tags: ['Ecommerce', 'Scalability'], icon: 'cart', bg: 'royal', categories: ['Ecommerce'], shot: { file: 'daaram', width: 1019, height: 603, alt: 'Daaram online clothing store home page' } },
  { name: 'SpaceOak Interiors', kicker: 'Luxury interiors', desc: 'A visual-first site for a premium interior brand.', tags: ['Luxury Brand', 'Visual Design'], icon: 'home', bg: 'night', categories: ['Luxury Brands'], shot: { file: 'spaceoak-interiors', width: 480, height: 1040, alt: 'SpaceOak Interiors mobile site: Transform Your Space Into a Masterpiece' } },
  { name: 'CNC Bespoke Designers', kicker: 'Bespoke craftsmanship', desc: 'Elegant showcase for bespoke design work.', tags: ['Luxury Brand', 'Identity'], icon: 'bulb', bg: 'ice', categories: ['Luxury Brands'], shot: { file: 'cnc-bespoke', width: 517, height: 550, alt: 'CNC Bespoke website: Bespoke Joinery' } },
  { name: 'Kavi Consulting Inc', kicker: 'Corporate platform', desc: 'Corporate presence built for credibility.', tags: ['Corporate', 'Consulting'], icon: 'briefcase', bg: 'royal', categories: ['Corporate'], shot: { file: 'kavi-consulting', width: 787, height: 504, alt: 'Kavi Consulting Inc. website home page' } },
]

const BG: Record<Project['bg'], string> = {
  night:
    'bg-[radial-gradient(90%_90%_at_80%_100%,rgba(47,107,255,.6),rgba(47,107,255,0)_60%),linear-gradient(160deg,#121B36,#070B16)]',
  ice: 'grad-ice',
  royal: 'bg-[linear-gradient(135deg,#1A3FBF,#2F6BFF_60%,#5B95FF)]',
}

/**
 * A project screenshot at its own proportions. Phone screens go in a phone that runs off the bottom edge,
 * wide ones whole in a browser window, and squarish ones in a window that runs off the bottom edge.
 */
function Screenshot({ shot }: { shot: NonNullable<Project['shot']> }) {
  const img = (
    <img
      src={`/projects/${shot.file}.webp`}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full"
    />
  )
  const ratio = shot.width / shot.height
  if (ratio < 0.7) {
    return (
      <div className="mt-5 w-[160px] self-start rounded-[22px] bg-[#0B1020] p-[5px] shadow-[0_10px_40px_rgba(10,20,60,.45)]">
        <div className="overflow-hidden rounded-[17px]">{img}</div>
      </div>
    )
  }
  return (
    <div
      // Whole windows: as wide as fits, with the picture at most 205px tall.
      style={{ maxWidth: ratio < 1.1 ? 250 : Math.min(290, Math.round(205 * ratio)) }}
      className={`w-[calc(100%-32px)] overflow-hidden rounded-xl bg-white shadow-[0_10px_40px_rgba(10,20,60,.35)] ${
        ratio < 1.1 ? 'mt-5 self-start' : 'self-center'
      }`}
    >
      <div className="flex gap-[5px] border-b border-line-2 px-2.5 py-[5px]" aria-hidden="true">
        <span className="size-[6px] rounded-full bg-line-2" />
        <span className="size-[6px] rounded-full bg-line-2" />
        <span className="size-[6px] rounded-full bg-line-2" />
      </div>
      {img}
    </div>
  )
}

/** Fades in on scroll, then its picture grows upwards while the text pops in. `wait` (ms) staggers the cards in a row. */
function ProjectCard({ p, wait }: { p: Project; wait: number }) {
  const ref = useReveal<HTMLDivElement>('[data-reveal]')
  return (
    <div ref={ref} data-reveal-scope data-reveal="fade" data-delay={wait} className="wc flex flex-col rounded-[26px] p-3.5">
      <div
        data-reveal="wipe-up"
        data-delay={wait + 550}
        className={`relative flex h-[250px] items-end justify-center overflow-hidden rounded-[18px] [--wipe-radius:18px] ${BG[p.bg]}`}
      >
        {p.shot ? <Screenshot shot={p.shot} /> : <MiniWindow icon={p.icon} title={p.name} compact />}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-2.5 pt-[18px] pb-2.5">
        <div data-reveal="pop" data-delay={wait + 600} className="mono text-[10px] text-brand">{p.kicker}</div>
        <div data-reveal="pop" data-delay={wait + 680} className="ant text-[28px] leading-[1.05]">{p.name}</div>
        <p data-reveal="pop" data-delay={wait + 760} className="m-0 text-[15px] leading-[1.5] text-muted">{p.desc}</p>
        <div data-reveal="pop" data-delay={wait + 840}>
          <Tags items={p.tags} />
        </div>
        <Link
          data-reveal="wipe-right"
          data-delay={wait + 1000}
          to="/contact"
          className="mt-auto self-start pt-2 text-sm font-semibold [--wipe-radius:0px]"
        >
          Start a similar project →
        </Link>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('All')
  const workRef = useReveal<HTMLElement>()
  const caseRef = useReveal<HTMLElement>()
  const caseCardRef = useReveal<HTMLDivElement>('[data-reveal]')
  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(filter))

  return (
    <>
      <PageHero
        badge="Portfolio — selected work"
        line1="Our work."
        line2="Real products, real impact."
        intro="Software, AI and web projects built for brands across India and beyond."
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f)
              document.getElementById('work')?.scrollIntoView()
            }}
            aria-pressed={filter === f}
            className={`mono cursor-pointer rounded-full px-3.5 py-[9px] ${
              filter === f ? 'bg-white text-ink' : 'chip-dark hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </PageHero>

      <LightBody>
        <section ref={workRef} id="work" className="wrap scroll-mt-6 pb-[calc(110*var(--u))]">
          <div data-reveal="pop">
            <SectionTitle eyebrow="01 — Selected work" line1="Some of our work." line2="Built to perform." />
          </div>
          {filter !== 'All' && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="mono text-muted">
                Showing {shown.length} · {filter}
              </span>
              <button type="button" onClick={() => setFilter('All')} className="mono cursor-pointer text-brand underline">
                Show all
              </button>
            </div>
          )}
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
            {shown.map((p, i) => (
              <ProjectCard key={p.name} p={p} wait={(i % 3) * 120} />
            ))}
          </div>
        </section>

        <section ref={caseRef} id="case-study" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="fade">
            <SectionTitle
              eyebrow="02 — Featured case study"
              line1="Restaurant CRM + WhatsApp Bot."
              line2="From chaos to autopilot."
            />
          </div>
          <div ref={caseCardRef} data-reveal-scope data-reveal="pop" className="dk relative mt-12 overflow-hidden rounded-[30px] p-7 sm:p-11">
            <div className="hz" style={{ top: '266.55px' }} />
            <div className="relative grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-7">
              <div>
                <div data-reveal="pop" data-delay="400" className="mono text-brand-4">The challenge</div>
                <div data-reveal="fade" data-delay="480" className="ant mt-3 text-[28px]">Orders and customers scattered across calls and chats.</div>
              </div>
              <div>
                <div data-reveal="pop" data-delay="550" className="mono text-brand-4">The solution</div>
                <div data-reveal="fade" data-delay="630" className="ant mt-3 text-[28px]">One CRM with a WhatsApp bot that replies, records and follows up.</div>
              </div>
              <div>
                <div data-reveal="pop" data-delay="700" className="mono text-brand-4">The result</div>
                <div data-reveal="fade" data-delay="780" className="ant mt-3 text-[28px]">Every order and customer in one place, with no follow-up forgotten.</div>
              </div>
            </div>
            <div className="relative mt-[30px]">
              <Tags dark popFrom={1000} items={['WhatsApp API', 'Automated workflows', 'CRM architecture', 'Customer lifecycle automation']} />
            </div>
          </div>
        </section>

        <CtaBand
          eyebrow="Next project"
          line1="Your project could be"
          line2="next."
          text="Tell us what you want to build. We’ll show you how."
          primary="Start a Project"
        />
      </LightBody>
      <SiteFooter />
    </>
  )
}
