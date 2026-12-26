import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter } from '../components/Footer'
import { CtaBand, LightBody, PageHero, SectionTitle, Tags } from '../components/Section'
import { type IconName } from '../components/Icon'
import { MiniWindow } from '../components/MiniWindow'
import { CLIENTS } from '../data/clients'
import { useReveal } from '../lib/useReveal'

const FILTERS = ['All', 'AI & Automation', 'Ecommerce', 'Restaurants', 'Healthcare', 'Business'] as const
type Filter = (typeof FILTERS)[number]

type Project = {
  name: string
  kicker: string
  desc: string
  tags: string[]
  icon: IconName
  bg: 'night' | 'ice' | 'royal'
  categories: Filter[]
  /** The longer write-up shown in the project's popup */
  details: string
  /** Id of the client in data/clients.ts: its website (if any) and town come from there */
  client?: string
  /** Square promo picture in public/projects, as `<photo>-640.webp` and `<photo>-1200.webp`. Without one, a drawn window shows instead. */
  photo?: string
}

const PROJECTS: Project[] = [
  { name: 'Gemraksha', kicker: 'Luxury ecommerce', desc: 'Premium store for high-value luxury products.', tags: ['Ecommerce', 'Luxury Retail'], icon: 'gem', bg: 'night', details: 'An online jewellery store built to make high-value gemstones feel safe to buy online. Rich product pages, clear certification details and a smooth checkout help customers buy with confidence.', client: 'gemraksha', categories: ['Ecommerce'], photo: 'gemraksha' },
  { name: 'CNC Bespoke Designers', kicker: 'Bespoke craftsmanship', desc: 'Elegant showcase for bespoke design work.', tags: ['Luxury Brand', 'Identity'], icon: 'bulb', bg: 'ice', details: 'A refined website for a bespoke joinery and interiors studio. Large, image-led pages let the craftsmanship speak for itself, with simple ways for visitors to ask for a quote.', client: 'cnc', categories: ['Business'], photo: 'cnc-bespoke' },
  { name: 'Yummy Dosa', kicker: 'Restaurant website', desc: 'An appetising online home for a South Indian restaurant in Ilford.', tags: ['Restaurant', 'Website'], icon: 'utensils', bg: 'royal', details: 'A website for a South Indian restaurant two minutes from Ilford station in London. The menu, location and opening details are easy to find, so visitors go from search to table quickly.', client: 'yummy-dosa', categories: ['Restaurants'], photo: 'yummy-dosa' },
  { name: 'TOD Realty Group', kicker: 'Real estate website', desc: 'A professional website for a Texas real estate group.', tags: ['Real Estate', 'Website'], icon: 'home', bg: 'night', details: 'A professional website for a real estate group in Katy, Texas. It presents their services clearly and makes it easy for buyers and sellers to reach the team.', client: 'tod', categories: ['Business'], photo: 'tod-realty' },
  { name: 'Kavi Consulting Inc', kicker: 'Corporate platform', desc: 'Corporate presence built for credibility.', tags: ['Corporate', 'Consulting'], icon: 'briefcase', bg: 'ice', details: 'A corporate website for a Houston consulting firm, built to earn trust from the first visit. A clean structure and clear services give clients a strong first impression.', client: 'kavi', categories: ['Business'], photo: 'kavi-consulting' },
  { name: 'Chickmaglore Coffee Cafe', kicker: 'Café brand', desc: 'A digital home for a coffee café brand in Hyderabad and Bengaluru.', tags: ['Café', 'Brand'], icon: 'utensils', bg: 'royal', details: 'A custom project for Chickmaglore Coffee Cafe, a coffee café brand with branches in Hyderabad and Bengaluru.', client: 'ccc-hyderabad', categories: ['Restaurants'], photo: 'ccc' },
  { name: 'Veda Gastro', kicker: 'Hospital website', desc: 'A clear, trustworthy website for a gastroenterology hospital.', tags: ['Healthcare', 'Website'], icon: 'health', bg: 'night', details: 'A website for Veda Gastro, a gastroenterology hospital in Kamareddy. Patients can learn about the hospital and its care, and get in touch to book a visit.', client: 'veda', categories: ['Healthcare'], photo: 'veda-gastro' },
  { name: 'Sparsha Skin & ENT Hospital', kicker: 'Hospital website', desc: 'A patient-friendly website for a skin and ENT hospital.', tags: ['Healthcare', 'Website'], icon: 'health', bg: 'ice', details: 'A website for a skin and ENT hospital in Kamareddy. Clear pages about its care help patients find the right treatment and contact the hospital easily.', client: 'sparsha', categories: ['Healthcare'], photo: 'sparsha' },
  { name: 'Spring Fields High School', kicker: 'Education', desc: 'A welcoming online home for a school and its families.', tags: ['Education', 'School'], icon: 'cap', bg: 'royal', details: 'A custom project for Spring Fields High School in Kamareddy, giving the school a modern digital home for parents and students.', client: 'spring-fields', categories: ['Business'], photo: 'spring-fields' },
  { name: 'MindScan', kicker: 'AI · Computer vision', desc: 'AI that reads emotional patterns and visual behaviour.', tags: ['AI', 'Emotion Recognition'], icon: 'star', bg: 'night', details: 'An AI product that uses computer vision to read emotional patterns and visual behaviour, presented through a calm, welcoming interface.', categories: ['AI & Automation'], photo: 'mindscan' },
  { name: 'Restaurant CRM + WhatsApp Bot', kicker: 'CRM · Automation', desc: 'Orders, customers and follow-ups on autopilot.', tags: ['CRM', 'WhatsApp'], icon: 'chat', bg: 'ice', details: 'A CRM for restaurants with a WhatsApp bot built in. Every order and customer sits in one place, and follow-ups go out automatically, so no customer is forgotten.', categories: ['AI & Automation', 'Restaurants'], photo: 'restaurant-crm' },
  { name: 'Vyshnavi Besan', kicker: 'Food brand', desc: 'A brand website for a maker of quality besan.', tags: ['Food Brand', 'Website'], icon: 'globe', bg: 'royal', details: 'A brand website for Vyshnavi Besan, a Kamareddy maker of quality gram flour, telling the brand\'s story and showing its products.', client: 'vyshnavi', categories: ['Business'], photo: 'vyshnavi-besan' },
]

/** The client behind a project, from the map data, for its website and town. */
const ALL_CLIENTS = Object.values(CLIENTS).flatMap(({ country, list }) => list.map((c) => ({ ...c, country })))
const clientOf = (p: Project) => ALL_CLIENTS.find((c) => c.id === p.client)

const BG: Record<Project['bg'], string> = {
  night:
    'bg-[radial-gradient(90%_90%_at_80%_100%,rgba(47,107,255,.6),rgba(47,107,255,0)_60%),linear-gradient(160deg,#121B36,#070B16)]',
  ice: 'grad-ice',
  royal: 'bg-[linear-gradient(135deg,#1A3FBF,#2F6BFF_60%,#5B95FF)]',
}

/** A project's promo picture. `big` is the sharper file, for the popup. */
function Photo({ p, big = false, className = '' }: { p: Project; big?: boolean; className?: string }) {
  return (
    <img
      src={`/projects/${p.photo}-${big ? 1200 : 640}.webp`}
      width={big ? 1200 : 640}
      height={big ? 1200 : 640}
      alt={`${p.name} shown on laptop, tablet and phone`}
      loading={big ? 'eager' : 'lazy'}
      decoding="async"
      className={`block size-full object-cover ${className}`}
    />
  )
}

/** Fades in on scroll, then its picture grows upwards while the text pops in. `wait` (ms) staggers the cards in a row. */
function ProjectCard({ p, wait, onOpen }: { p: Project; wait: number; onOpen: () => void }) {
  const ref = useReveal<HTMLDivElement>('[data-reveal]')
  return (
    <div ref={ref} data-reveal-scope data-reveal="fade" data-delay={wait} className="wc group relative flex flex-col overflow-hidden rounded-[26px]">
      {/* The whole card is the button that opens the popup */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${p.name} project details`}
        className="absolute inset-0 z-[1] cursor-pointer rounded-[26px] focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-brand"
      />
      <div
        data-reveal="wipe-up"
        data-delay={wait + 550}
        className={`relative flex aspect-square items-end justify-center overflow-hidden rounded-t-[26px] [--wipe-radius:26px_26px_0_0] ${BG[p.bg]}`}
      >
        {p.photo ? (
          <Photo p={p} className="transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <MiniWindow icon={p.icon} title={p.name} compact />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-6 pt-[22px] pb-6">
        <div data-reveal="pop" data-delay={wait + 600} className="mono text-[10px] text-brand">{p.kicker}</div>
        <div data-reveal="pop" data-delay={wait + 680} className="ant text-[28px] leading-[1.05]">{p.name}</div>
        <p data-reveal="pop" data-delay={wait + 760} className="m-0 text-[15px] leading-[1.5] text-muted">{p.desc}</p>
        <div data-reveal="pop" data-delay={wait + 840}>
          <Tags items={p.tags} />
        </div>
        <span
          data-reveal="wipe-right"
          data-delay={wait + 1000}
          aria-hidden="true"
          className="mt-auto self-start pt-2 text-sm font-semibold [--wipe-radius:0px] group-hover:text-brand"
        >
          View project →
        </span>
      </div>
    </div>
  )
}

/** Full details of one project: picture on the left, text on the right (stacked on phones). Esc, the × or a click outside closes it. */
function ProjectDialog({ p, onClose }: { p: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const client = clientOf(p)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    // Start on the × at the top, not the first link, so phones see the picture first
    closeRef.current?.focus({ preventScroll: true })
    dialog.scrollTop = 0
    const html = document.documentElement
    const before = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = before
    }
  }, [])
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      aria-labelledby="project-title"
      className="project-dialog m-auto max-h-[min(92dvh,760px)] w-[min(1080px,calc(100%-24px))] max-w-none overflow-y-auto rounded-[30px] bg-white p-0 text-ink md:overflow-hidden"
    >
      <div className="grid md:max-h-[inherit] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        {/* Picture: full width on phones, left half (as tall as the text needs) on wider screens */}
        <div className={`relative flex aspect-square items-center justify-center overflow-hidden md:aspect-auto md:min-h-[min(560px,80dvh)] ${p.photo ? 'bg-night' : BG[p.bg]}`}>
          {p.photo ? <Photo p={p} big className="md:absolute md:inset-0" /> : <MiniWindow icon={p.icon} title={p.name} />}
        </div>
        <div className="flex flex-col gap-4 p-6 sm:p-9 md:overflow-y-auto">
          <div className="mono text-[10px] text-brand">{p.kicker}</div>
          <h2 id="project-title" className="ant text-[clamp(30px,4vw,44px)] leading-[1.02]">{p.name}</h2>
          {client && (
            <div className="mono text-[10px] text-muted">
              {client.city === client.country ? client.country : `${client.city} · ${client.country}`}
            </div>
          )}
          <p className="m-0 text-[16px] leading-[1.65] text-muted">{p.details}</p>
          <Tags items={p.tags} />
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
            {client?.site ? (
              <a
                href={client.site}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-brand"
              >
                Visit website ↗
              </a>
            ) : (
              <span className="mono rounded-full border border-line bg-mist px-4 py-2.5 text-[10px] text-ink">Custom project</span>
            )}
            <Link to="/contact" className="text-sm font-semibold hover:text-brand">
              Start a similar project →
            </Link>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => ref.current?.close()}
        aria-label="Close"
        ref={closeRef}
        className="absolute top-3.5 right-3.5 z-[2] grid size-10 cursor-pointer place-items-center rounded-full bg-white/90 text-xl leading-none text-ink shadow-[0_4px_16px_rgba(10,20,60,.25)] hover:bg-white"
      >
        ×
      </button>
    </dialog>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('All')
  const [open, setOpen] = useState<Project | null>(null)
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
              <ProjectCard key={p.name} p={p} wait={(i % 3) * 120} onOpen={() => setOpen(p)} />
            ))}
          </div>
          {open && <ProjectDialog p={open} onClose={() => setOpen(null)} />}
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
