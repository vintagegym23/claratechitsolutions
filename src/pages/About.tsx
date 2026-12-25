import { useEffect, useRef, useState } from 'react'
import { SiteFooter } from '../components/Footer'
import { CtaBand, Eyebrow, LightBody, PageHero, SectionTitle } from '../components/Section'
import { CountUp } from '../components/CountUp'
import { Icon, type IconName } from '../components/Icon'
import { WorldMap } from '../components/WorldMap'
import { useReveal } from '../lib/useReveal'

/** Countries in "Global presence", shown as buttons above the map. */
const REGIONS = [
  { id: 'india', n: '01', t: 'India (HQ)' },
  { id: 'usa', n: '02', t: 'United States' },
  { id: 'uk', n: '03', t: 'United Kingdom' },
  { id: 'uae', n: '04', t: 'UAE' },
]

type Logo = { name: string; src: string }

const STACK: Logo[] = [
  { name: 'Google Workspace', src: '/tools/google-workspace.webp' },
  { name: 'Claude', src: '/tools/claude.webp' },
  { name: 'OpenAI ChatGPT', src: '/tools/openai.webp' },
  { name: 'n8n', src: '/tools/n8n.webp' },
  { name: 'Figma', src: '/tools/figma.webp' },
  { name: 'GitHub', src: '/tools/github.webp' },
  { name: 'Visual Studio Code', src: '/tools/vscode.webp' },
  { name: 'Postman', src: '/tools/postman.webp' },
  { name: 'Playwright', src: '/tools/playwright.webp' },
  { name: 'Jest', src: '/tools/jest.webp' },
  { name: 'Docker', src: '/tools/docker.webp' },
  { name: 'React', src: '/tools/react.webp' },
  { name: 'Node.js', src: '/tools/nodejs.webp' },
  { name: 'TypeScript', src: '/tools/typescript.webp' },
  { name: 'Tailwind CSS', src: '/tools/tailwind.webp' },
  { name: 'Flutter', src: '/tools/flutter.webp' },
  { name: 'PostgreSQL', src: '/tools/postgresql.webp' },
]

const PARTNERS: Logo[] = [
  { name: 'Biggmindz Solutions', src: '/partners/biggmindz.webp' },
  { name: 'AM Growth Partners', src: '/partners/am-growth-partners.webp' },
  { name: 'Kathuv', src: '/partners/kathuv.webp' },
]

const PILLARS: { icon: IconName; iconColor: string; title: string; text: string; box: string; textColor: string }[] = [
  {
    icon: 'target',
    iconColor: '#9CC2FF',
    title: 'Precision',
    text: 'Zero tolerance for error in architecture. Stability is the foundation of innovation.',
    box: 'dk min-h-[320px]',
    textColor: 'text-dim',
  },
  {
    icon: 'bulb',
    iconColor: '#2F6BFF',
    title: 'Innovation',
    text: 'Constant R&D in AI, cloud and high-performance systems.',
    box: 'wc min-h-[280px]',
    textColor: 'text-muted',
  },
  {
    icon: 'shield',
    iconColor: '#fff',
    title: 'Integrity',
    text: 'Transparency in how we handle data, relationships and technical debt.',
    box: 'min-h-[360px] bg-[linear-gradient(140deg,#1A3FBF,#2F6BFF_60%,#5B95FF)] text-white shadow-[0_14px_34px_rgba(47,107,255,.35)]',
    textColor: 'text-ice',
  },
]

/** Grows up from its bottom edge, then its contents pop in. Starts when the title is in view. */
function PillarCard({ p, wait }: { p: (typeof PILLARS)[number]; wait: number }) {
  const ref = useReveal<HTMLDivElement>('.ant')
  return (
    <div
      ref={ref}
      data-reveal-scope
      data-reveal="wipe-up"
      data-delay={wait}
      className={`flex flex-col justify-between gap-6 rounded-[28px] p-8 [--wipe-radius:28px] ${p.box}`}
    >
      <div data-reveal="pop" data-delay={wait + 600}>
        <Icon name={p.icon} size={34} color={p.iconColor} />
      </div>
      <div>
        <div data-reveal="pop" data-delay={wait + 700} className="ant text-[40px]">{p.title}</div>
        <p data-reveal="pop" data-delay={wait + 800} className={`mt-2.5 text-[15px] leading-[1.55] ${p.textColor}`}>{p.text}</p>
      </div>
    </div>
  )
}

const LogoBox = ({ logo }: { logo: Logo }) => (
  <img src={logo.src} alt={logo.name} title={logo.name} width={96} height={96} fetchPriority="low" className="size-[68px] max-w-none rounded-[18%] border border-[#e3e7ef] sm:size-[88px]" />
)

/** A heading with a row of logos under it, nothing else. `slide` makes the row scroll by itself in a loop. */
function LogoGroup({ eyebrow, line1, line2, logos, wait, slide }: { eyebrow: string; line1: string; line2: string; logos: Logo[]; wait: number; slide?: boolean }) {
  return (
    <div className="min-w-0">
      <div data-reveal="fade" data-delay={wait}>
        <SectionTitle eyebrow={eyebrow} line1={line1} line2={line2} className="text-[clamp(34px,3.65vw,48px)]!" />
      </div>
      {slide ? (
        <div data-reveal="fade" data-delay={wait + 200} className="logo-slide mt-9">
          {/* The second copy follows the first, so the loop has no gap */}
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0">
              {logos.map((l) => (
                <li key={l.name} className="mr-4 shrink-0">
                  <LogoBox logo={l} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ) : (
        <ul className="mt-9 flex flex-wrap gap-4">
          {logos.map((l, i) => (
            <li key={l.name} data-reveal="pop" data-delay={wait + 200 + i * 100}>
              <LogoBox logo={l} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** The ClaraQuants motto, one card per word. */
const QUANT_TRAITS = [
  ['Think', 'Curious minds who ask why before they ask how.'],
  ['Engineer', 'Builders who sweat the details nobody else sees.'],
  ['Innovate', 'Always learning, always chasing a better way.'],
] as const

export default function About() {
  const storyRef = useReveal<HTMLElement>('[data-reveal]')
  const founderRef = useReveal<HTMLDivElement>('[data-reveal]')
  const pillarsRef = useReveal<HTMLElement>()
  const lifeRef = useReveal<HTMLElement>()
  const lifeCardsRef = useReveal<HTMLDivElement>('[data-reveal="deal"] .ant')
  const presenceRef = useReveal<HTMLElement>()
  const quantsRef = useReveal<HTMLElement>()
  const stackRef = useReveal<HTMLElement>()
  const [region, setRegion] = useState<string | null>(null)
  const hover = useRef<{ id: string | null; timer: number }>({ id: null, timer: 0 })
  const chooseRegion = (id: string | null) => {
    clearTimeout(hover.current.timer)
    hover.current = { id, timer: 0 }
    setRegion(id)
  }
  /** Waits a moment first, so a mouse that is only passing by doesn't move the map. */
  const hoverRegion = (id: string | null) => {
    if (hover.current.id === id) return
    clearTimeout(hover.current.timer)
    hover.current = { id, timer: window.setTimeout(() => setRegion(id), 140) }
  }
  useEffect(() => () => clearTimeout(hover.current.timer), [])
  return (
    <>
      <PageHero
        badge="About — Claratech IT Solutions"
        line1="Humanizing"
        line2="high-performance engineering."
        intro="We bridge the gap between visionary ideas and technical reality. Headquartered in Hyderabad, India."
        horizonTop="80%"
      />

      <LightBody>
        {/* 01 Our story */}
        <section ref={storyRef} id="story" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="pop">
            <Eyebrow>01 — Our story</Eyebrow>
          </div>
          <div className="mt-7 flex flex-wrap items-stretch gap-7">
            <div className="min-w-0 flex-[1_1_560px]">
              <div data-reveal="pop" data-delay="80" className="ant text-[34px] leading-[1.08] sm:text-[clamp(38px,min(4.4vw,7.8vh),64px)]">
                "We don’t just build software.
                <br />
                <span className="gt">We architect the digital future of businesses.”</span>
              </div>
              <p data-reveal="fade" data-delay="450" className="mt-[26px] max-w-[560px] text-[17px] leading-[1.65] text-body">
                We saw too many business owners give up on going digital because the price of good technology scared them away. As engineers, we knew it didn’t have to be that way. So we started Claratech to build premium, enterprise-grade software at a fair price, so every business can go digital with less stress.
              </p>
            </div>
            <div
              ref={founderRef}
              data-reveal-scope
              data-reveal="fade"
              data-delay="350"
              className="dk relative flex min-h-[360px] min-w-0 flex-[1_1_320px] flex-col justify-end overflow-hidden rounded-[28px] p-7"
            >
              <div className="hz" style={{ top: '36%', left: '-40%', width: '180%', height: 400 }} />
              <img
                data-reveal="pop"
                data-delay="800"
                src="/founder.webp"
                alt="Gnaneshwara Sairam Indrala, founder of Claratech IT Solutions"
                width={84}
                height={84}
                loading="lazy"
                className="absolute top-7 left-7 size-[84px] rounded-full border border-[rgba(156,194,255,.35)] object-cover"
              />
              <div className="relative">
                <div data-reveal="pop" data-delay="900" className="ant text-[28px]">Gnaneshwara Sairam Indrala</div>
                <div data-reveal="pop" data-delay="980" className="mono mt-1.5 text-brand-4">Founder, CEO &amp; Director</div>
                <p data-reveal="pop" data-delay="1060" className="mt-3 text-[15px] leading-[1.55] text-dim">“Every business deserves technology that works as hard as it does.”</p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 What we believe */}
        <section ref={pillarsRef} id="pillars" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="fade">
            <SectionTitle eyebrow="02 — What we believe" line1="Three pillars." line2="Every line of code." />
          </div>
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] items-end gap-5">
            {PILLARS.map((p, i) => (
              <PillarCard key={p.title} p={p} wait={i * 120} />
            ))}
          </div>
        </section>

        {/* 03 Global presence */}
        <section ref={presenceRef} id="presence" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="pop">
            <SectionTitle eyebrow="03 — Global presence" line1="Built in Hyderabad." line2="Trusted across 4 countries." />
          </div>
          {/* Stays zoomed while the mouse is anywhere over the countries or the map */}
          <div onPointerLeave={(e) => e.pointerType === 'mouse' && hoverRegion(null)}>
            <div data-reveal="pop" role="group" aria-label="Countries" className="mt-8 grid gap-x-7 sm:grid-cols-2 lg:grid-cols-4">
              {REGIONS.map((r) => {
                const on = region === r.id
                return (
                  <button
                    key={r.id}
                    type="button"
                    aria-pressed={on}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && hoverRegion(r.id)}
                    // A mouse has already chosen it by hovering; a tap or the keyboard can also switch it off.
                    onClick={(e) => chooseRegion(on && (e.nativeEvent as PointerEvent).pointerType !== 'mouse' ? null : r.id)}
                    className={`group flex cursor-pointer items-center gap-4 border-b py-[22px] text-left transition-colors ${on ? 'border-brand' : 'border-line-2 hover:border-brand-4'}`}
                  >
                    <span className={`ant w-[46px] shrink-0 text-[44px] leading-none transition-colors ${on ? 'text-brand' : 'text-[#C2CAD9] group-hover:text-brand-4'}`}>{r.n}</span>
                    <span className="ant min-w-0 text-[26px] leading-tight">{r.t}</span>
                  </button>
                )
              })}
            </div>
            <div
              data-reveal="fade"
              className="dk relative mt-8 aspect-[4/3] w-full sm:aspect-[2/1] overflow-hidden rounded-[28px]"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(156,194,255,.22) 1.2px,transparent 1.4px),radial-gradient(70% 70% at 70% 50%,rgba(47,107,255,.35),rgba(47,107,255,0) 70%),linear-gradient(160deg,#121B36,#070B16)',
                backgroundSize: '14px 14px,100% 100%,100% 100%',
              }}
            >
              <WorldMap places={REGIONS} selected={region} onSelect={chooseRegion} onHover={hoverRegion} />
              <span className="mono pointer-events-none absolute bottom-[22px] left-6 text-brand-4">HQ · Hyderabad, India</span>
            </div>
          </div>
        </section>

        {/* 04 Life at Claratech */}
        <section ref={lifeRef} id="life" className="wrap pb-[calc(110*var(--u))]">
          <div data-reveal="fade">
            <SectionTitle eyebrow="04 — Life at Claratech" line1="A culture of" line2="continuous evolution." />
          </div>
          <div ref={lifeCardsRef} data-reveal-scope className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div data-reveal="grow" data-delay="100" className="dk relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[28px] p-[34px] md:col-span-2">
              <div className="hz" style={{ top: '281px', left: '-30%', width: '160%', height: 420 }} />
              <div className="relative">
                <div className="ant text-[38px]">Continuous Evolution</div>
                <p className="mt-2.5 max-w-[440px] text-[15px] leading-[1.55] text-dim">
                  Weekly Deep Dive sessions where engineers share breakthroughs in emerging tech.
                </p>
              </div>
            </div>
            <div data-reveal="deal" data-delay="700" className="wc flex flex-col justify-between gap-6 rounded-[28px] p-[34px]">
              <Icon name="users" size={34} color="#2F6BFF" />
              <div>
                <div className="ant text-[32px]">Engineering Mentorship</div>
                <p className="mt-2 text-[15px] text-muted">Learning alongside experienced engineers.</p>
              </div>
            </div>
            {[
              ['150+', 'Solutions delivered'],
              ['99%', 'Client satisfaction'],
              ['5+', 'Years building'],
            ].map(([v, l], i) => (
              <div key={l} data-reveal="deal" data-delay={820 + i * 120} className="wc rounded-[28px] p-[34px]">
                <div className="ant gt text-[72px] leading-none">
                  <CountUp value={v} delay={900 + i * 120} />
                </div>
                <div className="mono mt-2.5 text-muted">{l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 ClaraQuants: the people behind Claratech */}
        <section ref={quantsRef} id="claraquants" className="wrap pb-[calc(110*var(--u))]">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div data-reveal="fade">
              <SectionTitle eyebrow="05 — The people behind Claratech" line1="We're" line2="ClaraQuants." />
              <p className="mt-6 max-w-[520px] text-[17px] leading-[1.6] text-muted">
                Without our team, Claratech is just a name. Every product we ship carries the ideas, care and late-night
                problem solving of the people who build it. They treat each client's business like their own, push each
                other to do better work, and celebrate every launch together.
              </p>
              <p className="mt-4 max-w-[520px] text-[17px] leading-[1.6] text-muted">
                Joining us? You're not just taking a seat. You're becoming a ClaraQuant.
              </p>
              <div className="mono mt-6 text-brand">Welcome aboard, ClaraQuant.</div>
            </div>
            <div className="grid gap-4">
              {QUANT_TRAITS.map(([word, line], i) => (
                <div key={word} data-reveal="slide" data-delay={i * 120} className="wc flex items-baseline gap-5 rounded-[24px] px-7 py-6">
                  <span className="mono text-brand">0{i + 1}</span>
                  <div>
                    <div className="ant gt text-[34px] leading-none">{word}.</div>
                    <p className="mt-2 text-[15px] text-muted">{line}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 Tools we use | 07 Partner companies */}
        <section ref={stackRef} id="stack" className="wrap pb-[calc(110*var(--u))]">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:gap-9">
            <LogoGroup eyebrow="06 — Our stack" line1="Our AI & cloud stack" line2="and ecosystem." logos={STACK} wait={0} slide />
            <div aria-hidden="true" className="border-t-2 border-dotted border-[#b4bfd3] lg:border-t-0 lg:border-l-2" />
            <LogoGroup eyebrow="07 — Our network" line1="Trusted" line2="delivery network." logos={PARTNERS} wait={300} />
          </div>
        </section>

        <CtaBand
          eyebrow="Join our journey"
          line1="Partner with us,"
          line2="or build with us."
          text="Looking for an engineering partner or a place to do your best work? It starts with a conversation."
          primary="Partner With Us"
          secondary={{ label: 'View Open Roles ↗', href: '/contact' }}
        />
      </LightBody>
      <SiteFooter />
    </>
  )
}
