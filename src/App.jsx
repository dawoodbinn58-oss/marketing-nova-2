import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MenuBar from './components/MenuBar'
import WhatsAppButton from './components/whatsapp'
import clutchCardImage from './assets/home-clutch-card.png'

gsap.registerPlugin(ScrollTrigger)
const currentYear = new Date().getFullYear()

const reasons = [
  ['01', 'Planning around your business', 'Every decision starts with your goals, audience, and growth stage.'],
  ['02', 'People make the difference', 'Experienced specialists stay close to your project from start to finish.'],
  ['03', 'Growth backed by data', 'Clear reporting and practical insight improve performance continuously.'],
  ['04', 'Built for meaningful impact', 'Strategy, creativity, and technology work together to create measurable results.'],
]

const services = [
  ['Search Engine Optimization', 'Build lasting visibility through technical, local, and content-led SEO.', 'search'],
  ['E-commerce Development', 'Create fast, scalable stores that turn product discovery into conversion.', 'cart'],
  ['Digital Marketing', 'Reach the right audience with integrated, performance-led campaigns.', 'marketing'],
  ['Web Development', 'Launch polished websites designed around real customer journeys.', 'code'],
  ['Social Media Marketing', 'Build relevance, communities, and engagement across the right channels.', 'social'],
  ['Graphic Design', 'Develop a consistent visual identity for every brand touchpoint.', 'design'],
]

const process = [
  ['01', 'Discover', 'We learn your market, customers, ambitions, and challenges.'],
  ['02', 'Strategise', 'We turn insight into a focused, practical growth roadmap.'],
  ['03', 'Execute', 'Specialists launch, manage, and refine every channel.'],
  ['04', 'Grow', 'We measure impact and identify the next opportunity to scale.'],
]

const faqs = [
  ['What is digital marketing?', 'Digital marketing uses online channels to build awareness, attract audiences, and generate measurable business growth.'],
  ['Why does digital marketing matter?', 'It gives businesses a direct way to reach active customers, understand performance, and adapt faster.'],
  ['What is social media marketing?', 'It uses social platforms to publish useful content, build community, support relationships, and drive action.'],
  ['What is search engine optimisation?', 'SEO improves a website’s relevance and authority so it can appear more prominently in organic search.'],
]

function Icon({ type }) {
  const paths = {
    search: 'M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z',
    cart: 'M3 3h2l2.4 11.2a2 2 0 002 1.6h7.9a2 2 0 002-1.6L21 7H6m4 12h.01M17 19h.01',
    marketing: 'M3 11l14-7v14L3 11zm14-4h3v8h-3M7 15l1 5h4',
    code: 'M8 9l-4 3 4 3m8-6l4 3-4 3m-3-9l-2 12',
    social: 'M16 8a4 4 0 11-8 0 4 4 0 018 0zm-12 12a8 8 0 0116 0',
    design: 'M12 3l8 8-9 9H3v-8l9-9zm-5 17l9-9',
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5"><path d={paths[type]} /></svg>
}

function Heading({ eyebrow, title, copy, light = false }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <p className={`section-eyebrow ${light ? 'text-blue-300' : 'text-blue-600'}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-4xl ${light ? 'text-white' : 'text-slate-950'}`}>{title}</h2>
      {copy && <p className={`mx-auto mt-4 max-w-2xl text-sm leading-7 ${light ? 'text-slate-300' : 'text-slate-500'}`}>{copy}</p>}
    </div>
  )
}

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false)
  return (
    <button type="button" className="faq-item w-full border-b border-slate-200 py-5 text-left" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
      <span className="flex items-center justify-between gap-6 font-semibold text-slate-900">{question}<span className={`text-xl text-blue-600 transition-transform ${open ? 'rotate-45' : ''}`}>+</span></span>
      {open && <span className="block pr-8 pt-3 text-sm leading-7 text-slate-500">{answer}</span>}
    </button>
  )
}

function App() {
  const pageRef = useRef(null)
  const [activeReason, setActiveReason] = useState(null)

  useEffect(() => {
    const showClickHighlight = (event) => {
      const interactiveTarget = event.target.closest('button, a, [role="button"]')
      if (!interactiveTarget) return

      const highlight = document.createElement('span')
      highlight.className = 'click-highlight'
      highlight.style.left = `${event.clientX}px`
      highlight.style.top = `${event.clientY}px`
      document.body.appendChild(highlight)
      highlight.addEventListener('animationend', () => highlight.remove())
    }

    document.addEventListener('pointerdown', showClickHighlight)
    return () => document.removeEventListener('pointerdown', showClickHighlight)
  }, [])

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.hero-eyebrow', { y: 18, opacity: 0, duration: 0.7, ease: 'power3.out' })
      gsap.from('.hero-title', { y: 36, opacity: 0, duration: 0.9, delay: 0.12, ease: 'power3.out' })
      gsap.from('.hero-copy, .hero-actions', { y: 24, opacity: 0, duration: 0.8, stagger: 0.12, delay: 0.28, ease: 'power3.out' })
      gsap.from('.hero-dashboard', { scale: 0.92, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' })

      gsap.utils.toArray('.reveal-section').forEach((section) => {
        gsap.from(section.querySelectorAll('.reveal'), {
          y: 38,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        })
      })
    }, pageRef)
    return () => context.revert()
  }, [])

  return (
    <div ref={pageRef} className="min-h-screen overflow-hidden bg-white text-slate-950">
      <MenuBar />
      <main>
        <section id="home" className="relative pt-16">
          <div className="hero-grid absolute inset-0 -z-10" />
          <div className="mx-auto grid min-h-[610px] max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_0.92fr]">
            <div>
              <div className="hero-eyebrow inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700">Digital marketing agency</div>
              <h1 className="hero-title mt-5 max-w-[620px] text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-[62px]">Digital marketing that delivers growth for brands that want revenue—not just reports.</h1>
              <p className="hero-copy mt-5 max-w-xl text-base leading-7 text-slate-500">We combine strategic thinking, creative execution, and performance marketing to turn attention into measurable results.</p>
              <div className="hero-actions mt-7 flex flex-wrap items-center gap-5">
                <a href="#contact" className="cta-button rounded-md bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20">Get my free strategy</a>
                <a href="#contact" className="group flex items-center gap-2 text-sm font-bold text-slate-800">Talk to an expert <span className="transition-transform group-hover:translate-x-1">→</span></a>
              </div>
            </div>
            <div className="hero-dashboard relative min-h-[420px]">
              <div className="dashboard-card absolute inset-x-0 top-4 mx-auto w-full max-w-[560px]">
                <img
                  src={clutchCardImage}
                  alt="Marketing Nova client results and Clutch rating"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
          <div className="bg-blue-700 text-white">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/15 px-5 py-7 text-center sm:grid-cols-4 sm:px-8">
              {[['200+', 'Successful campaigns'], ['70%', 'Average growth'], ['300%', 'Peak campaign ROI'], ['6+', 'Specialist services']].map(([value, label]) => <div key={label} className="px-3"><p className="text-2xl font-bold sm:text-3xl">{value}</p><p className="mt-1 text-[10px] text-blue-100">{label}</p></div>)}
            </div>
          </div>
        </section>

        <section className="reveal-section py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Heading eyebrow="Why choose us" title="Why we are different from others" copy="Your growth is our shared goal. We combine honest strategy, experienced specialists, and clear reporting." />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {reasons.map(([number, title, copy], index) => (
                <button
                  type="button"
                  key={title}
                  aria-expanded={activeReason === index}
                  onClick={() => setActiveReason(index)}
                  className={`reveal reason-card min-h-[220px] border p-7 text-left sm:p-9 ${
                    activeReason === index
                      ? 'reason-card-active border-blue-600 bg-blue-600 text-white shadow-[0_20px_50px_rgba(37,99,235,.20)]'
                      : 'border-slate-200 bg-white text-slate-950'
                  }`}
                >
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${
                    activeReason === index ? 'bg-white/15 text-white' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {number}
                  </span>
                  <h3 className="mt-7 text-xl font-bold sm:text-2xl">{title}</h3>
                  <p className={`mt-4 max-w-xl text-sm leading-7 sm:text-base ${
                    activeReason === index ? 'text-blue-50' : 'text-slate-500'
                  }`}>
                    {copy}
                  </p>
                  <span className={`mt-6 flex items-center gap-2 text-sm font-bold ${
                    activeReason === index ? 'text-white' : 'text-blue-600'
                  }`}>
                    <span>{activeReason === index ? 'Selected' : 'Explore'}</span>
                    <span className="reason-arrow transition-transform">→</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="reveal mt-5 rounded-lg bg-blue-700 px-6 py-6 text-white sm:flex sm:items-center sm:justify-between"><div><p className="text-xl font-bold">70%</p><p className="mt-1 text-[10px] text-blue-100">Average growth for partners</p></div><p className="mt-4 max-w-2xl text-sm font-semibold leading-6 sm:mt-0">A reliable way to see exactly how digital marketing supports your next stage of growth.</p></div>
          </div>
        </section>

        <section id="services" className="reveal-section bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Heading eyebrow="Our expertise" title="Discover a wide range of business solutions" copy="Strategy, creative, media, and technology—connected under one experienced team." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(([title, copy, icon]) => <article key={title} className="reveal solution-card border border-slate-200 bg-white p-6"><span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600"><Icon type={icon} /></span><h3 className="mt-5 text-sm font-bold">{title}</h3><p className="mt-2 min-h-[72px] text-xs leading-6 text-slate-500">{copy}</p><a href="#contact" className="mt-4 inline-flex text-xs font-bold text-blue-600">Learn more →</a></article>)}
            </div>
          </div>
        </section>

        <section id="about" className="reveal-section py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="reveal"><p className="section-eyebrow text-blue-600">About Marketing Nova</p><h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-4xl">A digital agency built around your business.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-slate-500">We help ambitious brands find clarity, build relevance, and grow with confidence. Our work is strategic, measurable, and designed to make a lasting difference.</p><a href="#contact" className="cta-button mt-7 inline-flex rounded-md bg-blue-600 px-5 py-3 text-sm font-bold text-white">Learn about us</a></div>
            <div className="reveal grid grid-cols-3 gap-3 rounded-xl border border-slate-200 p-5">{[['200+', 'Campaigns'], ['6+', 'Expertise'], ['50+', 'Brands']].map(([value, label]) => <div key={label} className="text-center"><p className="text-2xl font-bold text-blue-600">{value}</p><p className="mt-2 text-[10px] text-slate-500">{label}</p></div>)}</div>
          </div>
        </section>

        <section className="reveal-section bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Heading eyebrow="Our process" title="A clear path to better growth" copy="Simple stages, transparent decisions, and continuous improvement." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{process.map(([number, title, copy]) => <article key={title} className="reveal process-card border border-slate-200 bg-white p-6"><p className="text-xs font-bold text-blue-600">{number}</p><h3 className="mt-8 text-base font-bold">{title}</h3><p className="mt-3 text-xs leading-6 text-slate-500">{copy}</p></article>)}</div>
          </div>
        </section>

        <section className="reveal-section py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Heading eyebrow="Client stories" title="Check out what our happy customers say" />
            <div className="reveal mt-10">
              <div className="testimonials-banner relative flex min-h-[280px] items-end overflow-hidden rounded-lg bg-slate-950 p-7 text-white">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(37,99,235,.65),transparent_32%),linear-gradient(135deg,#0f172a,#1d4ed8)]" />
                <button type="button" className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-blue-600 shadow-xl" aria-label="Play customer story">▶</button>
                <p className="relative text-xs font-bold uppercase tracking-[0.16em] text-blue-100">Marketing Nova — Client story</p>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[['Our specialist partner', 'Marketing Nova gave us focus and a strategy we could understand.'], ['Clearer decisions', 'The team brought structure, consistency, and measurable improvement.'], ['Stronger growth', 'We saw better leads, stronger campaigns, and a more confident brand.']].map(([title, copy]) => <article key={title} className="border border-slate-200 p-5"><p className="text-xs font-bold">{title}</p><p className="mt-3 text-[11px] leading-6 text-slate-500">{copy}</p></article>)}
              </div>
            </div>
          </div>
        </section>

        <section className="reveal-section bg-slate-50 py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="reveal"><p className="section-eyebrow text-blue-600">Frequently asked questions</p><h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">Answers to your questions</h2></div>
            <div className="reveal">{faqs.map(([question, answer]) => <FaqItem key={question} question={question} answer={answer} />)}</div>
          </div>
        </section>

        <section id="contact" className="reveal-section py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="reveal overflow-hidden rounded-xl bg-blue-700 px-6 py-14 text-center text-white sm:px-12">
              <p className="section-eyebrow text-blue-200">Start a conversation</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">Don’t be sold… start a conversation.</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">Tell us what you want to achieve. We’ll identify the clearest next step.</p>
              <a href="mailto:marketingnova@info.com" className="cta-button mt-7 inline-flex rounded-md bg-white px-6 py-3 text-sm font-bold text-blue-700">marketingnova@info.com</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-4">
          <div><p className="text-lg font-bold text-white">Marketing Nova</p><p className="mt-4 text-xs leading-6 text-slate-400">Digital strategy, marketing, and creative for brands ready to grow.</p></div>
          {[['Company', ['Home', 'About', 'Services', 'Contact']], ['Services', ['SEO', 'Paid Media', 'Social Media', 'Web Development']], ['Contact', ['marketingnova@info.com', 'Strategy calls', 'Project enquiries']]].map(([heading, links]) => <div key={heading}><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">{heading}</p><ul className="mt-4 space-y-3 text-xs text-slate-400">{links.map((link) => <li key={link}>{link.includes('@') ? <a href={`mailto:${link}`} className="transition-colors hover:text-blue-300">{link}</a> : link}</li>)}</ul></div>)}
        </div>
        <div className="border-t border-white/10"><div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-[11px] text-slate-500 sm:px-8 md:flex-row md:justify-between"><p>© {currentYear} Marketing Nova. All rights reserved.</p><div className="flex gap-5"><a href="#home">Privacy</a><a href="#home">Terms</a></div></div></div>
      </footer>

      <WhatsAppButton />
    </div>
  )
}

export default App
