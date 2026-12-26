import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.webp'
import { Navbar } from '../components/Navbar'
import { HomeFooter } from '../components/Footer'
import { Eyebrow, HeroBadge, LightBody } from '../components/Section'
import { Faq } from '../components/Faq'
import { CountUp } from '../components/CountUp'
import { Typewriter, introTiming, type TypeLine } from '../components/Typewriter'
import { LoopVideo } from '../components/LoopVideo'
import { Icon } from '../components/Icon'
import { useReveal } from '../lib/useReveal'
import { CONTACT } from '../data/contact'
import { HOME_FAQS } from '../data/faqs'

const ArrowCircle = ({ className = '' }: { className?: string }) => (
  <span className={`absolute right-[22px] bottom-[22px] flex size-[38px] items-center justify-center rounded-full ${className}`}>→</span>
)

const HEADLINE: TypeLine[] = [
  { text: 'Your business' },
  { text: 'deserves software', gradient: true },
  { text: 'that works' },
  { text: 'as hard as you.', gradient: true },
]

/** Step cards in "How we work": they slide out one by one, once the big card has faded in. */
const stepSlide = (n: number) => ({
  'data-reveal': 'slide',
  'data-delay': 550 + n * 120,
  style: { '--n': n } as CSSProperties,
})

const FAQ_HEADLINE: TypeLine[] = [{ text: 'Questions?' }, { text: 'We’ve got answers.', gradient: true }]

/** Real client quotes, used with their permission. The cards stay hidden while this is empty. */
const TESTIMONIALS: { quote: string; name: string; company: string }[] = []

/** Testimonial cards: they drop out from behind the numbers card, left to right. */
const quoteDrop = (n: number) => ({
  'data-reveal': 'drop',
  'data-delay': 500 + n * 120,
  style: { '--n': n } as CSSProperties,
})

export default function Home() {
  const whatRef = useReveal<HTMLElement>()
  const whoRef = useReveal<HTMLElement>('h2')
  const howRef = useReveal<HTMLElement>()
  const stepsRef = useReveal<HTMLDivElement>('[data-reveal]:nth-child(2)')
  const workRef = useReveal<HTMLElement>('h2')
  const workDarkRef = useReveal<HTMLDivElement>('[data-reveal]')
  const workLightRef = useReveal<HTMLDivElement>('[data-reveal]')
  const workLinksRef = useReveal<HTMLDivElement>('[data-reveal]')
  const chatRef = useReveal<HTMLDivElement>('[data-reveal]')
  const getRef = useReveal<HTMLElement>()
  const quotesRef = useReveal<HTMLDivElement>('[data-reveal]')
  const faqRef = useReveal<HTMLElement>('h2')
  const talkRef = useReveal<HTMLDivElement>('h2')
  return (
    <>
      {/* HERO */}
      <section id="top" className="bg-hero relative flex min-h-[calc(100vh_+_40px)] flex-col overflow-hidden pb-[calc(40px_+_48*var(--u))] text-white">
        <LoopVideo
          sources={[
            { src: '/hero-flow-1080.mp4', media: '(max-width: 900px)' },
            { src: '/hero-flow-1440.mp4' },
          ]}
          cycle={6}
          poster="/hero-flow-poster.webp"
          className="absolute inset-0 z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(4,10,24,.75) 0%, rgba(4,10,24,.6) 42%, rgba(4,10,24,.25) 62%, rgba(4,10,24,.5) 100%), linear-gradient(180deg, rgba(4,10,24,0) 70%, #040A18 100%)',
          }}
        />
        {/* Below lg the text spans the full width, so dim the whole video a little more */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[rgba(4,10,24,.35)] lg:hidden" />
        <Navbar />

        <div
          className="relative z-[2] mx-auto grid w-full max-w-[1244px] flex-1 content-center items-start gap-12 px-5 py-[calc(24*var(--u))] sm:px-8 lg:grid-cols-[minmax(0,1fr)_484px]"
          style={introTiming(HEADLINE)}
        >
          <div className="min-w-0">
            <HeroBadge>Software · AI · Automation — Hyderabad</HeroBadge>
            <Typewriter
              lines={HEADLINE}
              className="ant mt-10 max-w-[728px] text-[44px] leading-[1.02] sm:text-[clamp(52px,min(6.4vw,9.6vh),92px)]"
            />
            <p className="pop [--o:1] mt-8 max-w-[600px] text-lg leading-[1.6] text-white">
              Claratech is a custom software, AI &amp; automation company in Hyderabad — building intelligent products for India, USA, UK and UAE.
            </p>
            <a
              href="#what"
              className="pop [--o:2] mt-[34px] inline-flex gap-2 border-b-2 border-brand pb-1 text-base font-semibold text-brand-4 hover:text-white"
            >
              Discover our story <span>↓</span>
            </a>

            {/* Mobile-only service strip: fills the hero on phones (dashboard is hidden there) */}
            <div className="pop [--o:4] mt-10 grid grid-cols-3 divide-x divide-[rgba(156,194,255,.18)] rounded-2xl border border-[rgba(156,194,255,.22)] bg-[rgba(10,16,36,.55)] backdrop-blur-md md:hidden">
              {(
                [
                  ['codeSlash', 'Custom', 'Software'],
                  ['cpu', 'AI', 'Solutions'],
                  ['layers', 'Process', 'Automation'],
                ] as const
              ).map(([icon, l1, l2]) => (
                <div key={l2} className="flex flex-col items-start gap-2 px-3 py-3.5 min-[400px]:flex-row min-[400px]:items-center min-[400px]:gap-2.5">
                  <span className="shrink-0">
                    <Icon name={icon} size={22} color="#5B95FF" round={false} />
                  </span>
                  <span className="text-[12.5px] leading-[1.3] text-frost">
                    {l1}
                    <br />
                    {l2}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating dashboard */}
          <div className="relative mt-[14px] hidden h-[max(450px,calc(540*var(--u)))] lg:block">
            <div className="pop [--o:4] absolute top-[50px] right-[50px] left-[90px] rounded-[30px] border border-[rgba(156,194,255,.45)] bg-[linear-gradient(160deg,#121B36,#0A1024)] px-6 py-[26px] shadow-[0_0_60px_rgba(47,107,255,.45),0_30px_60px_rgba(0,0,0,.5)]">
              <div className="flex items-center justify-between">
                <span className="size-[30px] rounded-full bg-[linear-gradient(135deg,#5B95FF,#2F6BFF)]" />
                <span className="mono text-[10px] text-brand-4">Live · Today</span>
              </div>
              <div className="ant mt-4 text-[30px] text-white">Your business, on autopilot</div>
              <div className="mono mt-1 text-[10px] text-faint">Claratech dashboard</div>
              <div className="mt-[18px] flex flex-col gap-3 rounded-2xl border border-[rgba(156,194,255,.15)] bg-white/5 px-4 py-3.5 text-sm text-frost">
                <div>✓ New lead captured from website</div>
                <div>✓ WhatsApp bot replied instantly</div>
                <div>✓ Invoice generated &amp; sent</div>
              </div>
              <div className="mt-4 flex h-[70px] items-end gap-2">
                <span className="h-[30%] flex-1 rounded bg-[#1E2A50]" />
                <span className="h-[55%] flex-1 rounded bg-[#2A3F7A]" />
                <span className="h-[40%] flex-1 rounded bg-[#1E2A50]" />
                <span className="h-[75%] flex-1 rounded bg-brand" />
                <span className="h-[60%] flex-1 rounded bg-[#2A3F7A]" />
                <span className="h-[95%] flex-1 rounded bg-[linear-gradient(#9CC2FF,#2F6BFF)] shadow-[0_0_16px_#2F6BFF]" />
              </div>
            </div>
            <div className="stk pop [--o:6] top-2.5 left-2.5 -rotate-[8deg] shadow-[0_0_30px_rgba(47,107,255,.35)]">
              <Icon name="codeSlash" size={36} color="#9CC2FF" round={false} />
            </div>
            <div className="stk pop [--o:7] bottom-10 left-[30px] rotate-[6deg] shadow-[0_0_30px_rgba(47,107,255,.35)]">
              <Icon name="bot" size={36} color="#9CC2FF" round={false} />
            </div>
          </div>
        </div>
      </section>

      <LightBody>
        {/* 01 WHAT WE DO */}
        <section ref={whatRef} id="what" className="wrap scroll-mt-6 pb-[calc(120*var(--u))] text-center">
          <div data-reveal="pop">
            <Eyebrow>01 — What we do</Eyebrow>
            <h2 className="ant h-section mt-[18px] mb-14 text-ink sm:text-[clamp(44px,min(5vw,8.6vh),72px)]">
              Five ways we
              <br />
              <span className="gt">power your business.</span>
            </h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5 text-left">
            <div className="flex flex-col gap-5">
              <div data-reveal="grow" className="dk relative min-h-[220px] overflow-hidden rounded-[26px] p-[26px]">
                <div className="hz" style={{ top: '70%', left: '-40%', width: '180%', height: 400 }} />
                <div className="relative">
                  <Icon name="code" color="#5B95FF" round={false} />
                  <div className="ant mt-2.5 text-[30px] leading-[1.1]">
                    Software
                    <br />
                    Development
                  </div>
                  <p className="mt-2.5 max-w-[200px] text-sm text-dim">Web, Android, iOS &amp; SaaS apps</p>
                </div>
              </div>
              <Link data-reveal="grow" to="/solutions#s2" className="wc relative block min-h-[220px] rounded-[26px] p-[26px] text-ink hover:text-ink">
                <Icon name="database" color="#0D1117" round={false} />
                <div className="ant mt-2.5 text-[30px] leading-[1.1]">
                  Enterprise
                  <br />
                  ERP &amp; CRM
                </div>
                <p className="mt-2.5 max-w-[200px] text-sm text-muted">Digitise and connect operations</p>
                <ArrowCircle className="border border-[#D5DBE7]" />
              </Link>
            </div>

            <div data-reveal="grow" className="wc flex flex-col gap-3.5 rounded-[30px] p-[26px] shadow-[0_20px_50px_rgba(47,107,255,.12)]">
              <div className="mx-auto mb-2 h-[22px] w-[40%] rounded-full bg-ink" />
              <div className="flex items-center justify-between gap-2">
                <span className="ant text-2xl">Web &amp; Ecommerce</span>
                <span className="mono rounded-full bg-ice px-2.5 py-[5px] text-[10px] text-brand">Live sites</span>
              </div>
              {[
                { t: 'Custom Ecommerce', s: 'Stores that sell', dot: 'bg-[linear-gradient(135deg,#5B95FF,#2F6BFF)]' },
                { t: 'Business Websites', s: 'Sites that bring leads', dot: 'bg-brand-4' },
                { t: 'SEO & GEO', s: 'Found on Google & AI', dot: 'bg-ink' },
              ].map((r) => (
                <div key={r.t} className="flex items-center gap-3 rounded-[14px] bg-mist p-3.5">
                  <span className={`size-7 shrink-0 rounded-full ${r.dot}`} />
                  <div>
                    <div className="text-sm font-semibold">{r.t}</div>
                    <div className="mono text-[9px] tracking-[1px] text-muted">{r.s}</div>
                  </div>
                </div>
              ))}
              <Link to="/solutions" className="btn-grad mt-auto rounded-full p-3.5 text-center font-semibold hover:text-white">
                Explore Solutions →
              </Link>
            </div>

            <div className="flex flex-col gap-5">
              <Link data-reveal="grow" to="/solutions#s3" className="wc relative block min-h-[220px] rounded-[26px] p-[26px] text-ink hover:text-ink">
                <Icon name="star" color="#0D1117" round={false} />
                <div className="ant mt-2.5 text-[30px] leading-[1.1]">AI &amp; Data</div>
                <p className="mt-2.5 max-w-[200px] text-sm text-muted">AI apps, ML &amp; data analytics</p>
                <ArrowCircle className="border border-[#D5DBE7]" />
              </Link>
              <Link
                data-reveal="grow"
                to="/solutions#s4"
                className="relative block min-h-[220px] overflow-hidden rounded-[26px] border border-[#DCE5F7] bg-[linear-gradient(150deg,#FFFFFF_0%,#E6EEFF_55%,#BFD5FF_100%)] p-[26px] text-ink hover:text-ink"
              >
                <Icon name="chat" color="#0D1117" round={false} />
                <div className="ant mt-2.5 text-[30px] leading-[1.1]">
                  Automation &amp;
                  <br />
                  WhatsApp Bots
                </div>
                <p className="mt-2.5 max-w-[200px] text-sm text-body">Work that runs itself</p>
                <ArrowCircle className="bg-white" />
              </Link>
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section ref={whoRef} id="who" className="bg-band relative mx-3 overflow-hidden rounded-[32px] px-5 pt-[calc(110*var(--u))] pb-[calc(190*var(--u))] text-center text-white sm:mx-6 sm:px-8">
          <div className="hz" style={{ top: 'auto', bottom: 'calc(150 * var(--u) - 700px)' }} />
          <div className="relative">
            <div data-reveal="pop" data-delay="500">
              <Eyebrow dark>Who we are</Eyebrow>
            </div>
            <h2 data-reveal="fade" className="ant mx-auto mt-[18px] max-w-[900px] text-[40px] leading-[1.05] sm:text-[clamp(44px,min(5vw,9vh),76px)]">
              Engineers who think
              <br />
              <span className="gt">like business owners.</span>
            </h2>
            <p data-reveal="pop" data-delay="620" className="mx-auto mt-[26px] max-w-[560px] text-lg leading-[1.6] text-dim">
              Headquartered in Hyderabad. Building for ambitious businesses across India, USA, UK and UAE.
            </p>
            <div className="mt-[30px] flex flex-wrap justify-center gap-2.5">
              {['India · HQ', 'USA', 'UK', 'UAE'].map((c, i) => (
                <span key={c} data-reveal="pop" data-delay={850 + i * 80} className="mono rounded-full border border-[rgba(156,194,255,.35)] bg-white/[.04] px-4 py-[9px]">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div data-reveal="pop" data-delay="1170" className="stk top-[60px] left-[6%] hidden -rotate-6 md:flex">
            <Icon name="globe" size={34} color="#9CC2FF" round={false} />
          </div>
          <div data-reveal="pop" data-delay="1250" className="stk top-20 right-[7%] hidden rotate-[8deg] md:flex">
            <Icon name="shield" size={34} color="#9CC2FF" round={false} />
          </div>
        </section>

        {/* 02 HOW WE WORK */}
        <section ref={howRef} id="how" className="wrap py-[calc(120*var(--u))]">
          <div data-reveal="pop">
            <Eyebrow>02 — How we work</Eyebrow>
            <h2 className="ant h-section mt-[18px] mb-14 sm:text-[clamp(44px,min(5vw,8.6vh),72px)]">
              From “we have an idea”
              <br />
              <span className="gt">to it’s live.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-5">
            <div data-reveal="fade" className="dk relative z-[5] min-h-[520px] min-w-0 flex-[1_1_420px] overflow-hidden rounded-[30px] px-6 pt-9 sm:px-9">
              <div className="ant text-[34px]">Your project, mapped</div>
              <p className="mt-2.5 max-w-[320px] text-[15px] leading-[1.55] text-dim">Clear milestones, weekly updates, no surprises.</p>
              <div className="absolute right-5 -bottom-5 left-5 rounded-t-[30px] border border-[rgba(156,194,255,.6)] bg-white px-[22px] pt-6 pb-10 text-ink shadow-[0_0_60px_rgba(47,107,255,.5)] sm:right-[70px] sm:left-[70px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="ant text-[22px]">Project timeline</span>
                  <span className="mono rounded-full bg-ice px-2.5 py-[5px] text-[9px] text-brand">4 stages</span>
                </div>
                <div className="mt-4 flex flex-col gap-2.5">
                  {[
                    { n: '01', t: 'Discovery call ✓', c: 'bg-brand text-white' },
                    { n: '02', t: 'Design approved ✓', c: 'bg-brand-4 text-ink' },
                    { n: '03', t: 'Sprint in progress…', c: 'bg-ink text-white' },
                  ].map((s) => (
                    <div key={s.n} className="flex items-center gap-3 rounded-[14px] bg-mist px-3 py-2.5">
                      <span className={`mono rounded-lg p-2 text-[9px] tracking-[1px] ${s.c}`}>{s.n}</span>
                      <span className="text-sm font-semibold">{s.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div ref={stepsRef} data-reveal-scope className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
              <div {...stepSlide(0)} className="dk flex items-center gap-[22px] rounded-3xl px-7 py-[26px]">
                <span className="mono text-brand-4">01</span>
                <div className="flex-1">
                  <div className="ant text-[30px]">Discover</div>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-dim">We learn your business, users and goals.</p>
                </div>
              </div>
              {[
                { n: '02', t: 'Design', d: 'Premium UI/UX, prototyped before we code.' },
                { n: '03', t: 'Develop', d: 'Agile sprints, scalable code, constant QA.' },
              ].map((s, i) => (
                <div key={s.n} {...stepSlide(i + 1)} className="wc flex items-center gap-[22px] rounded-3xl px-7 py-[26px]">
                  <span className="mono text-brand">{s.n}</span>
                  <div className="flex-1">
                    <div className="ant text-[30px]">{s.t}</div>
                    <p className="mt-1.5 text-[15px] leading-[1.5] text-muted">{s.d}</p>
                  </div>
                </div>
              ))}
              <div {...stepSlide(3)} className="grad-royal flex items-center gap-[22px] rounded-3xl px-7 py-[26px] shadow-[0_14px_34px_rgba(47,107,255,.35)]">
                <span className="mono text-[#DCE7FF]">04</span>
                <div className="flex-1">
                  <div className="ant text-[30px]">Deploy</div>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-ice">Cloud launch, analytics and post-live scaling.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 OUR WORK */}
        <section ref={workRef} id="work" className="wrap pb-[calc(130*var(--u))] text-center">
          <div data-reveal="pop" data-delay="400">
            <Eyebrow>03 — Our work &amp; who we serve</Eyebrow>
          </div>
          <h2 data-reveal="fade" className="ant h-section mt-[18px] sm:text-[clamp(44px,min(5vw,8.6vh),72px)]">
            Built for brands that
            <br />
            <span className="gt">mean business.</span>
          </h2>
          <p data-reveal="pop" data-delay="500" className="mx-auto mt-5 max-w-[520px] text-[17px] leading-[1.6] text-body">
            From luxury jewellery stores to AI systems — if it runs a business, we build it.
          </p>
          <div className="mt-[30px] mb-11 flex flex-wrap justify-center gap-2.5">
            {['Jewellery', 'Restaurants', 'Healthcare', 'Real Estate', 'Logistics', 'Corporate'].map((c, i) => (
              <span key={c} data-reveal="pop" data-delay={620 + i * 60} className="mono rounded-full border border-line bg-white px-4 py-2.5">
                {c}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-5 text-left">
            <div ref={workDarkRef} data-reveal-scope data-reveal="fade" className="dk relative grid min-w-0 flex-[1_1_440px] grid-cols-2 gap-3.5 overflow-hidden rounded-[28px] p-[26px]">
              <div data-reveal="grow" data-delay="350" className="flex min-h-[130px] flex-col justify-between rounded-2xl bg-[linear-gradient(135deg,#1A3FBF,#2F6BFF)] p-4 shadow-[0_0_30px_rgba(47,107,255,.4)]">
                <span className="mono text-[9px] text-[#DCE7FF]">Luxury ecommerce</span>
                <span className="ant text-2xl">Gemraksha</span>
              </div>
              <div data-reveal="grow" data-delay="450" className="flex min-h-[130px] flex-col justify-between rounded-2xl border border-[rgba(156,194,255,.25)] bg-white/[.06] p-4">
                <span className="mono text-[9px] text-brand-4">CRM + WhatsApp</span>
                <span className="ant text-2xl">Restaurant CRM</span>
              </div>
              <div data-reveal="grow" data-delay="550" className="flex min-h-[130px] flex-col justify-between rounded-2xl border border-[rgba(156,194,255,.25)] bg-white/[.06] p-4">
                <span className="mono text-[9px] text-brand-4">AI · Computer vision</span>
                <span className="ant text-2xl">MindScan</span>
              </div>
              <div data-reveal="grow" data-delay="650" className="flex min-h-[130px] flex-col justify-between rounded-2xl bg-white p-4 text-ink">
                <span className="mono text-[9px] text-brand">Hospital website</span>
                <span className="ant text-2xl">Veda Gastro</span>
              </div>
              <span data-reveal="grow" data-delay="750" className="mono col-span-full justify-self-start rounded-full bg-white/[.06] px-3.5 py-2 text-[10px] text-brand-4">
                Some of our work
              </span>
            </div>
            <div ref={workLightRef} data-reveal-scope data-reveal="fade" className="wc min-w-0 flex-[1_1_440px] rounded-[28px] p-7 sm:p-10">
              <div data-reveal="wipe-down" data-delay="350" className="ant text-[34px] leading-[1.1]">
                Everything a project needs,
                <br />
                <span className="gt">nothing it doesn’t.</span>
              </div>
              <div data-reveal="wipe-down" data-delay="600" className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 text-[15px]">
                {['Custom-built', 'AI-driven', 'Fast delivery', 'Secure core', 'Scalable', '24/7 support'].map((f) => (
                  <div key={f}>
                    <span className="text-brand">✔</span> {f}
                  </div>
                ))}
              </div>
              <div data-reveal="wipe-down" data-delay="900" className="mono mt-7 text-muted">Precision · Innovation · Integrity</div>
              <Link data-reveal="pop" data-delay="1100" to="/portfolio" className="pill btn-grad mt-[26px] px-6 py-[15px] hover:text-white">
                View all work <span>→</span>
              </Link>
            </div>
          </div>
          <div ref={workLinksRef} data-reveal-scope className="mt-5 flex flex-wrap gap-5 text-left">
            <Link
              data-reveal="wipe-right"
              to="/industries"
              className="wc flex flex-[1_1_440px] items-center justify-between gap-3 rounded-full py-4 pr-4 pl-[26px] text-[15px]"
            >
              Healthcare, logistics or corporate? We build there too.
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mist">→</span>
            </Link>
            <Link
              data-reveal="wipe-right"
              data-delay="150"
              to="/industries"
              className="flex flex-[1_1_440px] items-center justify-between gap-3 rounded-full bg-[linear-gradient(90deg,#E6EEFF,#BFD5FF)] py-4 pr-4 pl-[26px]"
            >
              <span className="ant text-[26px]">Explore our industries</span>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white">+</span>
            </Link>
          </div>
        </section>

        {/* 04 IS THIS YOU? */}
        <section id="talk" className="bg-band-right relative mx-3 overflow-hidden rounded-[32px] px-5 pt-[calc(100*var(--u))] pb-[calc(170*var(--u))] sm:mx-6 sm:px-8">
          <div className="hz" style={{ top: '78%', left: '-10%', width: '120%' }} />
          <div className="relative mx-auto flex max-w-[1100px] flex-wrap items-center gap-14">
            <div ref={chatRef} className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
              <ChatRow delay={0} initials="RK" text="Our leads are stuck in a WhatsApp group." />
              <div className="flex items-center justify-end gap-3">
                <span data-reveal="grow" data-delay="400" className="origin-[calc(100%_+_28px)_50%] rounded-[18px] border border-[rgba(156,194,255,.25)] bg-white/[.08] px-[18px] py-[13px] text-[15px] text-white">
                  Billing still lives in Excel.
                </span>
                <Avatar delay={250} initials="SM" />
              </div>
              <ChatRow delay={500} initials="AP" text="Customers wait hours for a reply." />
              <div className="flex items-center gap-3">
                <span data-reveal="fade" data-delay="800" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white">
                  <img src={logo} alt="" className="size-5 object-contain" />
                </span>
                <span data-reveal="grow" data-delay="950" className="origin-[-28px_50%] rounded-[18px] bg-[linear-gradient(90deg,#2F6BFF,#4D8DFF)] px-[18px] py-[13px] text-[15px] text-white shadow-[0_0_30px_rgba(47,107,255,.55)]">
                  We can automate all three.
                </span>
              </div>
            </div>
            <div ref={talkRef} className="min-w-0 flex-[1_1_420px] text-white">
              <div data-reveal="pop">
                <Eyebrow dark>04 — Is this you?</Eyebrow>
              </div>
              <h2 data-reveal="pop" data-delay="80" className="ant h-band mt-[18px]">
                Sound familiar?
                <br />
                <span className="gt">Let’s fix it.</span>
              </h2>
              <p data-reveal="pop" data-delay="200" className="mt-[22px] max-w-[440px] text-[17px] leading-[1.6] text-dim">
                Free consultation. No obligation. We reply within 24 hours.
              </p>
              <div data-reveal="fade" data-delay="550" className="mt-8 flex flex-wrap gap-3.5">
                <Link to="/contact" className="pill bg-white px-[26px] py-4 text-ink">
                  Book Free Consultation <span>→</span>
                </Link>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="pill border-[1.5px] border-[rgba(156,194,255,.5)] px-6 py-[15px] text-white hover:text-white"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 05 WHAT YOU GET */}
        <section ref={getRef} className="wrap pt-[calc(120*var(--u))] pb-[calc(110*var(--u))]">
          <div data-reveal="pop">
            <Eyebrow>05 — What you get</Eyebrow>
            <h2 className="ant h-section mt-[18px] mb-12 sm:text-[clamp(44px,min(5vw,8.6vh),72px)]">
              Not just code.
              <br />
              <span className="gt">Results.</span>
            </h2>
          </div>
          <div data-reveal="fade" className="wc relative z-[5] grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-5 rounded-[26px] px-5 py-[30px]">
            <Stat value={<><span className="sl" style={{ height: 34, width: 7 }} /><CountUp value="150+" /></>} label="Solutions delivered" border />
            <Stat value={<CountUp value="99%" />} label="Client satisfaction" border />
            <Stat value={<CountUp value="4" />} label="Countries served" border />
            <Stat value={<span className="gt"><CountUp value="24/7" /></span>} label="Support" />
          </div>
          {TESTIMONIALS.length > 0 && (
            <div ref={quotesRef} data-reveal-scope className="drop-area mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
              {TESTIMONIALS.map((t, i) => (
                <figure key={t.name} {...quoteDrop(i)} className={`m-0 rounded-3xl p-7 ${i === 0 ? 'dk overflow-hidden' : 'wc'}`}>
                  <blockquote className={`m-0 text-[17px] leading-[1.55] ${i === 0 ? 'text-white' : ''}`}>“{t.quote}”</blockquote>
                  <figcaption className={`mono mt-[18px] ${i === 0 ? 'text-brand-4' : 'text-muted'}`}>
                    {t.name} · {t.company}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        {/* 06 FAQ */}
        <section
          ref={faqRef}
          id="faq"
          className="mx-auto box-border max-w-[900px] px-5 pb-[calc(120*var(--u))] sm:px-8"
          style={introTiming(FAQ_HEADLINE)}
        >
          <div data-reveal="fade">
            <Eyebrow>06 — FAQ</Eyebrow>
          </div>
          <Typewriter
            as="h2"
            onScroll
            lines={FAQ_HEADLINE}
            className="ant h-section mt-[18px] mb-10 sm:text-[clamp(44px,min(5vw,8.6vh),72px)]"
          />
          <Faq items={HOME_FAQS} revealAfter={950} />
        </section>

        <HomeFooter />
      </LightBody>
    </>
  )
}

function Avatar({ initials, delay }: { initials: string; delay: number }) {
  return (
    <span data-reveal="fade" data-delay={delay} className="mono flex size-8 shrink-0 items-center justify-center rounded-full bg-[#1E2A50] text-[9px] tracking-normal text-brand-4">
      {initials}
    </span>
  )
}

/** Chat message: the profile picture fades in, then the bubble grows out of its centre (28px to the left). */
function ChatRow({ initials, text, delay }: { initials: string; text: string; delay: number }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar initials={initials} delay={delay} />
      <span data-reveal="grow" data-delay={delay + 150} className="origin-[-28px_50%] rounded-[18px] bg-white px-[18px] py-[13px] text-[15px] text-ink">{text}</span>
    </div>
  )
}

function Stat({ value, label, border = false }: { value: ReactNode; label: string; border?: boolean }) {
  return (
    <div className={`px-5 ${border ? 'sm:border-r sm:border-line' : ''}`}>
      <div className="ant text-[52px]">{value}</div>
      <div className="mono mt-1.5 text-muted">{label}</div>
    </div>
  )
}
