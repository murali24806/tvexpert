import { useEffect, useState } from 'react'
import { CalendarCheck, Cpu, Home as HomeIcon, Mail, MapPin, MessageCircle, Phone, SearchCheck, ShieldCheck, Sparkles, Tv, Wrench } from 'lucide-react'
import { MotionConfig, motion } from 'motion/react'
import heroImage from './assets/tv-technician.png'
import slideBrands from './assets/slide-brands.jpg'
import slideDoorstep from './assets/slide-doorstep.jpg'
import slideRepair from './assets/slide-repair.jpg'
import tvExpertsLogo from './assets/tv-experts-logo.png'
import Home from './Home'
import { BookingForm } from '@/components/ui/booking-form'
import { BrandScroller, BrandScrollerReverse } from '@/components/ui/brand-scroller'
import { Footer } from '@/components/ui/footer-1'
import { ServiceProcessTracker } from '@/components/ui/service-process-tracker'
import { TVServiceShelf } from '@/components/ui/tv-service-shelf'

const phone = '+918309312270'
const displayPhone = '+91 83093 12270'
const email = 'tvexperts.hyd@gmail.com'
const address = '13-49, Plot No 8, Road No - 13, Vowels Reading Room, Alkapuri, L.B. Nagar'
const mapUrl = 'https://maps.app.goo.gl/ufih1uDYygbVwmCq7?g_st=awb'
const mapEmbedUrl = 'https://maps.google.com/maps?q=Vowels+Reading+Room,+Alkapuri,+L.B.+Nagar,+Hyderabad,+Telangana&t=&z=16&ie=UTF8&iwloc=&output=embed'
const whatsappMessage =
  'Hello TV Experts, I need TV repair/service. My TV brand is ______ and the problem is ______. Please help me with the service.'
const whatsappUrl = `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(whatsappMessage)}`

type IconName =
  | 'arrow'
  | 'audio'
  | 'backlight'
  | 'board'
  | 'call'
  | 'check'
  | 'chevron'
  | 'chip'
  | 'clock'
  | 'display'
  | 'hdmi'
  | 'menu'
  | 'network'
  | 'power'
  | 'shield'
  | 'software'
  | 'spark'
  | 'tools'
  | 'whatsapp'
  | 'x'

const paths: Record<IconName, React.ReactNode> = {
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  audio: <><path d="M11 5 6 9H3v6h3l5 4V5Z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" /></>,
  backlight: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8M12 18v3M8 9h8M7 13h10" /></>,
  board: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 8h4v4H8zM16 8v2M16 14v2M8 16h4M12 12l4 4" /></>,
  call: <path d="M7.2 3.4 9.5 7c.3.5.2 1.1-.2 1.5l-1.4 1.2a14.5 14.5 0 0 0 6.4 6.4l1.2-1.4c.4-.4 1-.5 1.5-.2l3.6 2.3c.5.3.7.9.5 1.4l-.7 2.1c-.2.5-.7.9-1.3.9C10.2 21.2 2.8 13.8 2.8 4.9c0-.6.4-1.1.9-1.3l2.1-.7c.5-.2 1.1 0 1.4.5Z" />,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3M10 10h4v4h-4z" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  display: <><rect x="2.5" y="4" width="19" height="14" rx="2" /><path d="M8 21h8M12 18v3M6 14l3-3 2 2 4-5 3 4" /></>,
  hdmi: <><path d="M5 8h14l2 3v6H3v-6l2-3Z" /><path d="M7 12v2M10 12v2M14 12v2M17 12v2" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  network: <><path d="M4.9 9a10.5 10.5 0 0 1 14.2 0M7.8 12a6.2 6.2 0 0 1 8.4 0M10.5 15a2.2 2.2 0 0 1 3 0" /><circle cx="12" cy="18.5" r=".7" fill="currentColor" stroke="none" /></>,
  power: <><path d="M12 2v10M7.2 5.4a8 8 0 1 0 9.6 0" /></>,
  shield: <><path d="M12 3 5 6v5c0 4.5 2.8 8.1 7 10 4.2-1.9 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  software: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01M8 13l-2 2 2 2M16 13l2 2-2 2M13.5 12l-3 6" /></>,
  spark: <><path d="m12 3 1.2 4.2L17 9l-3.8 1.8L12 15l-1.2-4.2L7 9l3.8-1.8L12 3Z" /><path d="m19 14 .7 2.3L22 17.5l-2.3 1.2L19 21l-.7-2.3-2.3-1.2 2.3-1.2L19 14ZM5 3l.7 2.3L8 6.5 5.7 7.7 5 10l-.7-2.3L2 6.5l2.3-1.2L5 3Z" /></>,
  tools: <><path d="m14 6 4-4 4 4-4 4M16 8 6 18M4 16l4 4-2 2H2v-4l2-2Z" /><path d="m13 13 7 7" /></>,
  whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z" /><path d="M8.1 7.5c.2-.5.5-.5.8-.5h.5l1.1 2.5c.1.3.1.5-.1.7l-.8 1c1 1.8 2.2 2.7 4 3.3l.8-1c.2-.2.4-.3.7-.2l2.4 1.2c.3.2.4.4.3.7-.3 1.5-1.5 2.3-2.9 2.2-4.4-.3-8-3.7-8.4-8.1-.1-.7.3-1.4.6-1.8Z" /></>,
  x: <><path d="m6 6 12 12M18 6 6 18" /></>,
}

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const reasons = [
  {
    step: '01',
    icon: SearchCheck,
    title: 'Professional Diagnosis',
    text: 'We identify the likely cause of the problem before recommending a repair.',
  },
  {
    step: '02',
    icon: Wrench,
    title: 'Experienced Technicians',
    text: 'Our technicians handle different types of TV electronic and display-related problems.',
  },
  {
    step: '03',
    icon: Tv,
    title: 'Multiple TV Technologies',
    text: 'Service for LED, LCD, Smart TV, OLED and QLED televisions.',
  },
  {
    step: '04',
    icon: Cpu,
    title: 'Appropriate Replacement Parts',
    text: 'Where replacement is required, suitable replacement components are recommended based on the TV model and fault.',
  },
  {
    step: '05',
    icon: ShieldCheck,
    title: 'Transparent Service',
    text: 'Customers are informed about the identified problem and recommended repair before proceeding.',
  },
  {
    step: '06',
    icon: HomeIcon,
    title: 'Home Service',
    text: 'Customers can contact us to enquire about convenient home-service availability.',
  },
  {
    step: '07',
    icon: Sparkles,
    title: 'Repair Before Replacement',
    text: 'Where technically and economically practical, we assess whether repair is possible before recommending complete replacement.',
    featured: true,
  },
] as const

const serviceLocations = [
  'Kukatpally',
  'KPHB',
  'Miyapur',
  'Chandanagar',
  'Lingampally',
  'Ameerpet',
  'Panjagutta',
  'Begumpet',
  'SR Nagar',
  'Sanath Nagar',
  'Madhapur',
  'Kondapur',
  'Gachibowli',
  'Film Nagar',
  'Manikonda',
  'Jubilee Hills',
  'Banjara Hills',
  'Secunderabad',
  'Tarnaka',
  'Uppal',
  'Nagole',
  'L.B. Nagar',
  'Dilsukhnagar',
  'Kothapet',
  'Vanasthalipuram',
] as const

const waLink = (service?: string) =>
  service
    ? `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(`Hello TV Experts, I need help with: ${service}. My TV brand is ______.`)}`
    : whatsappUrl

type RouteConfig = {
  sectionId: string
  title: string
  description: string
}

const ROUTE_META: Record<string, RouteConfig> = {
  '/': {
    sectionId: 'top',
    title: 'TV Experts – TV Repair in L.B. Nagar & Hyderabad | All Brands',
    description:
      'TV Experts offers doorstep TV repair in L.B. Nagar & across Hyderabad for LED, LCD, Smart, OLED & QLED TVs. Motherboard, screen, backlight, power board, HDMI, software, audio, Wi-Fi, T-Con & panel-bonding services. Call 8309312270.',
  },
  '/services': {
    sectionId: 'services',
    title: 'TV Repair Services | LED, OLED, QLED & Motherboard | TV Experts Hyderabad',
    description:
      'Explore 12 TV repair services from TV Experts in L.B. Nagar & Hyderabad: screen & display, OLED & QLED bonding, backlight, T-Con, motherboard, power board, HDMI, audio, Wi-Fi, software, wall mount & inspection.',
  },
  '/brands': {
    sectionId: 'brands',
    title: 'All Major TV Brands Repair in Hyderabad | TV Experts L.B. Nagar',
    description:
      'Doorstep TV repair for Samsung, LG, Sony, TCL, Hisense, Panasonic, Philips, Mi, OnePlus, Vu, Toshiba, Haier, Realme, Kodak & BPL televisions in L.B. Nagar & Hyderabad.',
  },
  '/about': {
    sectionId: 'about',
    title: 'About Us | TV Experts – TV Repair in L.B. Nagar, Hyderabad',
    description:
      'Learn about TV Experts Hyderabad — experienced technicians providing diagnosis-first, repair-first television service across L.B. Nagar and Hyderabad.',
  },
  '/contact': {
    sectionId: 'book',
    title: 'Contact Us & Book Doorstep TV Repair | TV Experts L.B. Nagar',
    description:
      'Book doorstep TV repair in L.B. Nagar & Hyderabad. Call or WhatsApp 8309312270, email tvexperts.hyd@gmail.com, or share your live GPS location.',
  },
}

function normalizePath(pathname: string) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return clean in ROUTE_META ? clean : '/'
}

function applyRouteSeo(path: string) {
  const clean = normalizePath(path)
  const meta = ROUTE_META[clean] ?? ROUTE_META['/']
  const canonicalUrl = `https://www.tvexperts.co.in${clean === '/' ? '/' : clean}`
  document.title = meta.title
  const descEl = document.querySelector('meta[name="description"]')
  if (descEl) {
    descEl.setAttribute('content', meta.description)
  }
  const canonicalEl = document.querySelector('link[rel="canonical"]')
  if (canonicalEl) {
    canonicalEl.setAttribute('href', canonicalUrl)
  }
  const ogUrlEl = document.querySelector('meta[property="og:url"]')
  if (ogUrlEl) {
    ogUrlEl.setAttribute('content', canonicalUrl)
  }
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28, scale: 0.985 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function smoothScrollToId(id: string, duration = 1050) {
  const target = document.getElementById(id)
  if (!target) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.scrollIntoView({ behavior: 'auto', block: 'start' })
    return
  }

  const headerOffset = id === 'top' ? 0 : 72
  const startY = window.scrollY
  const targetY = id === 'top' ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset)
  const distance = targetY - startY
  const startTime = performance.now()
  const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / duration)
    window.scrollTo({ top: startY + distance * easeInOutCubic(progress), behavior: 'instant' as ScrollBehavior })
    if (progress < 1) {
      requestAnimationFrame(step)
    }
  }
  requestAnimationFrame(step)
}

function App() {
  const [highlightedService, setHighlightedService] = useState<string | null>(null)
  const [activeNav, setActiveNav] = useState<'Home' | 'Services' | 'Book'>('Home')

  useEffect(() => {
    const onScroll = () => {
      const bookEl = document.getElementById('book')
      const servicesEl = document.getElementById('services')
      const scrollPos = window.scrollY + 220
      if (bookEl && scrollPos >= bookEl.offsetTop) {
        setActiveNav('Book')
      } else if (servicesEl && scrollPos >= servicesEl.offsetTop) {
        setActiveNav('Services')
      } else {
        setActiveNav('Home')
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const initialPath = normalizePath(window.location.pathname)
    applyRouteSeo(initialPath)
    if (initialPath !== '/') {
      const targetId = ROUTE_META[initialPath].sectionId
      requestAnimationFrame(() => smoothScrollToId(targetId, 750))
    }

    const onPopState = () => {
      const path = normalizePath(window.location.pathname)
      applyRouteSeo(path)
      smoothScrollToId(ROUTE_META[path].sectionId, 950)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const onLinkClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const href = anchor.getAttribute('href')
      if (!href) return

      if (href.startsWith('#')) {
        if (href === '#') return
        const targetId = href.slice(1)
        if (!document.getElementById(targetId)) return
        e.preventDefault()
        smoothScrollToId(targetId, 1050)
        return
      }

      if (href.startsWith('/')) {
        const path = normalizePath(href)
        if (!(path in ROUTE_META)) return
        e.preventDefault()
        if (window.location.pathname !== path) {
          window.history.pushState(null, '', path)
        }
        applyRouteSeo(path)
        smoothScrollToId(ROUTE_META[path].sectionId, 1050)
      }
    }
    document.addEventListener('click', onLinkClick)
    return () => document.removeEventListener('click', onLinkClick)
  }, [])

  function handleSelectService(serviceId?: string) {
    setHighlightedService(serviceId ?? null)
    if (window.location.pathname !== '/services') {
      window.history.pushState(null, '', '/services')
    }
    applyRouteSeo('/services')
    smoothScrollToId('services', 1350)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f5f3ed] text-[#142b2b]">
        <Home phone={phone} waLink={waLink} onSelectService={handleSelectService} activeNav={activeNav} />

        <div
          aria-label="Hyderabad service locations"
          className="group relative w-full overflow-hidden border-y border-[#1b4644] bg-[#123332] py-3.5 text-white"
        >
          <div
            className="ticker-track flex w-max items-center whitespace-nowrap group-hover:[animation-play-state:paused]"
            style={{ animationDuration: '44s' }}
          >
            {[0, 1].map((copyIdx) => (
              <div key={copyIdx} className="flex shrink-0 items-center" aria-hidden={copyIdx === 1}>
                {serviceLocations.map((location) => (
                  <span key={`${copyIdx}-${location}`} className="inline-flex items-center">
                    <a
                      href={waLink(`Doorstep TV repair in ${location}`)}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={copyIdx === 1 ? -1 : undefined}
                      className="px-4 font-display text-sm font-bold tracking-wide text-white/90 transition hover:text-[#d5ed6e] sm:px-5 sm:text-[15px]"
                    >
                      {location}
                    </a>
                    <span className="text-xs text-[#ff5c3e]" aria-hidden="true">•</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <main>
          <section id="services" className="relative overflow-hidden bg-white px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
            <div className="pointer-events-none absolute -right-44 top-24 size-[34rem] rounded-full border border-[#eceeed]" />
            <div className="pointer-events-none absolute -right-24 top-44 size-[22rem] rounded-full border border-[#eceeed]" />
            <div className="w-full">
              <motion.div {...fadeUp()} className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-end">
                <div>
                  <p className="eyebrow">What we repair</p>
                  <h2 className="section-title">One expert team.<br />Every TV problem.</h2>
                </div>
                <p className="max-w-2xl text-base leading-7 text-[#526262] lg:justify-self-end lg:text-lg">
                  From a TV that will not turn on to complex picture, sound and connectivity faults, tap any service on the shelf to inspect what we check and book a doorstep visit.
                </p>
              </motion.div>
              <motion.div {...fadeUp(0.08)} className="mt-10">
                <TVServiceShelf phone={phone} waLink={waLink} highlightedId={highlightedService} />
              </motion.div>
              <motion.div
                {...fadeUp(0.12)}
                whileHover={{ y: -2 }}
                className="relative mt-10 overflow-hidden rounded-[2rem] bg-[#d9ed82] px-7 py-8 shadow-[0_15px_45px_rgba(66,91,42,.1)] sm:flex sm:items-center sm:justify-between sm:px-10"
              >
                <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full border-[40px] border-white/20" />
                <div className="relative">
                  <div className="flex items-center gap-3"><Icon name="spark" className="size-6" /><h3 className="font-display text-xl font-extrabold">OLED, QLED & panel bonding</h3></div>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-[#3f5a42]">Specialised diagnosis for advanced displays. Repair is subject to the TV model, fault condition and component availability.</p>
                </div>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="relative mt-5 inline-flex shrink-0 items-center gap-2 font-display text-sm font-extrabold sm:ml-8 sm:mt-0">Ask an expert <Icon name="arrow" className="size-4" /></a>
              </motion.div>
            </div>
          </section>

          <section id="brands" className="relative overflow-hidden border-t border-[#eee] bg-white px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
            <div className="w-full">
              <motion.div {...fadeUp()} className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
                <div>
                  <p className="eyebrow">All TV Brands</p>
                  <h2 className="section-title">Repair &amp; Service for All Major TV Brands</h2>
                </div>
                <div className="lg:justify-self-end lg:max-w-xl">
                  <p className="text-base leading-7 text-[#526262] lg:text-lg">
                    TV Experts provides repair and service for a wide range of TV brands and models across LED, LCD, Smart TV, OLED and QLED technologies.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {['LED', 'LCD', 'Smart TV', 'OLED', 'QLED'].map((tech, idx) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.28, delay: idx * 0.04 }}
                        whileHover={{ y: -2 }}
                        className="rounded-full border border-[#e3e7e5] bg-[#f8faf9] px-3.5 py-1 text-xs font-bold tracking-wide text-[#142b2b]"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div {...fadeUp(0.08)} className="mt-8 space-y-3">
                <BrandScroller waLink={waLink} />
                <BrandScrollerReverse waLink={waLink} />
              </motion.div>

              <motion.div
                {...fadeUp(0.12)}
                className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#e6e9e6] bg-[#f8f9f7] px-5 py-4 sm:flex-row sm:items-center sm:px-7"
              >
                <p className="font-display text-base font-bold text-[#142b2b] sm:text-lg">
                  “No matter the brand, we&apos;ll diagnose the problem and recommend the right solution.”
                </p>
                <a
                  href="#book"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#123332] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#ff5c3e] sm:text-sm"
                >
                  Book brand checkup <Icon name="arrow" className="size-4" />
                </a>
              </motion.div>
            </div>
          </section>

          <section id="why-us" className="relative overflow-hidden border-t border-[#eee] bg-white px-5 py-12 text-[#142b2b] sm:px-8 lg:px-10 lg:py-16">
            <div className="relative w-full">
              <motion.div {...fadeUp()}>
                <p className="eyebrow mb-2">Why TV Experts</p>
                <h2 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.04em] text-[#142b2b] sm:text-4xl">
                  Why Choose TV Experts?
                </h2>
              </motion.div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {reasons.map((item, idx) => {
                  const ReasonIcon = item.icon
                  const isFeatured = 'featured' in item && item.featured
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -3 }}
                      className={`group rounded-2xl border p-4 transition duration-300 sm:p-5 ${isFeatured
                        ? 'border-[#cfe0bd] bg-[#f1f8e7] shadow-[0_6px_20px_rgba(20,43,43,0.04)] hover:border-[#b7d19c] sm:col-span-2'
                        : 'border-[#e3e8e3] bg-white shadow-[0_4px_16px_rgba(20,43,43,0.03)] hover:border-[#ff5c3e]/40 hover:shadow-[0_10px_24px_rgba(20,43,43,0.06)]'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid size-9 shrink-0 place-items-center rounded-xl transition ${isFeatured
                            ? 'bg-[#123332] text-[#d5ed6e] group-hover:bg-[#ff5c3e] group-hover:text-white'
                            : 'bg-[#fff2ef] text-[#e54e34] group-hover:bg-[#ff5c3e] group-hover:text-white'
                            }`}
                        >
                          <ReasonIcon className="size-4" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-sm font-extrabold text-[#142b2b] sm:text-[15px]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-xs leading-5 text-[#4c5e5d] sm:text-[13px]">
                        {item.text}
                      </p>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </section>

          <section id="process" className="border-t border-[#eee] bg-white px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
            <div className="w-full">
              <motion.div {...fadeUp()} className="text-center">
                <p className="eyebrow">Simple service process</p>
                <h2 className="section-title">From faulty to fixed.</h2>
                <p className="mx-auto mt-4 max-w-xl leading-7 text-[#647271]">No confusing jargon or surprise work. You approve the recommended service before we begin.</p>
              </motion.div>
              <motion.div {...fadeUp(0.1)} className="mt-10">
                <ServiceProcessTracker />
              </motion.div>
            </div>
          </section>

          <section id="about" className="border-t border-[#eee] bg-white px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
            <div className="grid w-full items-center gap-10 lg:grid-cols-[.98fr_1.02fr] lg:gap-12">
              {/* Clean About Content Card */}
              <motion.div
                {...fadeUp(0.08)}
                className="flex flex-col justify-center rounded-[2rem] border border-[#d8e3d6] bg-[#edf3ec] p-6 shadow-[0_16px_45px_rgba(20,43,43,0.06)] sm:p-9"
              >
                <p className="eyebrow mb-2">About us</p>
                <h2 className="font-display text-3xl font-extrabold tracking-[-0.04em] text-[#142b2b] sm:text-4xl">
                  About TV Experts
                </h2>

                <p className="mt-4 text-sm leading-6 text-[#3b4d4c] sm:text-[15px] sm:leading-7">
                  TV Experts is a professional television repair and service company dedicated to helping customers restore their TVs instead of replacing them unnecessarily. We provide repair and service solutions for a wide range of television brands and technologies, including LED, LCD, Smart TV, OLED and QLED models.
                </p>

                <p className="mt-4 text-sm leading-6 text-[#3b4d4c] sm:text-[15px] sm:leading-7">
                  Our technicians diagnose various television problems, including motherboard faults, power-board issues, backlight problems, HDMI faults, audio problems, software issues, Wi-Fi/network problems, T-Con board issues and selected panel-bonding requirements.
                </p>

                <p className="mt-4 text-sm leading-6 text-[#3b4d4c] sm:text-[15px] sm:leading-7">
                  Our approach is simple: understand the problem, diagnose it correctly, explain the available solution and carry out the required repair professionally.
                </p>

                <div className="mt-6 rounded-2xl border border-[#d5dfd3] bg-white p-4 shadow-[0_6px_18px_rgba(20,43,43,0.04)] sm:p-5">
                  <div className="flex items-center gap-2">
                    <span className="grid size-7 place-items-center rounded-lg bg-[#123332] text-[#d5ed6e]">
                      <Sparkles className="size-3.5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#142b2b] sm:text-sm">
                      Our Mission
                    </h3>
                  </div>
                  <p className="mt-2 text-sm font-medium leading-6 text-[#354c3b]">
                    To make professional TV repair more accessible, transparent and convenient for customers.
                  </p>
                </div>
              </motion.div>

              {/* Multi-photo visual bento gallery */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3 }}
                  className="group relative h-56 overflow-hidden rounded-3xl border border-[#e5e8e4] shadow-[0_14px_35px_rgba(20,43,43,0.08)] sm:col-span-7 sm:h-64"
                >
                  <img
                    src={slideDoorstep}
                    alt="Technician inspecting a wall-mounted television at customer home"
                    className="h-full w-full object-cover object-[70%_20%] transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d2424]/75 via-[#0d2424]/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-display text-sm font-extrabold sm:text-base">On-Site TV Inspection</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3 }}
                  className="group relative h-52 overflow-hidden rounded-3xl border border-[#e5e8e4] shadow-[0_14px_35px_rgba(20,43,43,0.08)] sm:col-span-5 sm:h-64"
                >
                  <img
                    src={slideBrands}
                    alt="High-contrast OLED and QLED smart television display calibration"
                    className="h-full w-full object-cover object-[68%_center] transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f1f]/75 via-[#0b1f1f]/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-display text-sm font-extrabold sm:text-base">LED · OLED · QLED</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3 }}
                  className="group relative h-48 overflow-hidden rounded-3xl border border-[#e5e8e4] shadow-[0_14px_35px_rgba(20,43,43,0.08)] sm:col-span-5 sm:h-56"
                >
                  <img
                    src={slideRepair}
                    alt="Close-up television circuit board testing with multimeter probe"
                    className="h-full w-full object-cover object-[75%_center] transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a120d]/80 via-[#2a120d]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-display text-sm font-extrabold sm:text-base">Board-Level Testing</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3 }}
                  className="group relative h-52 overflow-hidden rounded-3xl border border-[#e5e8e4] shadow-[0_14px_35px_rgba(20,43,43,0.08)] sm:col-span-7 sm:h-56"
                >
                  <img
                    src={heroImage}
                    alt="Experienced technician carrying out professional television repair"
                    className="h-full w-full object-cover object-[72%_28%] transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d2424]/75 via-[#0d2424]/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-display text-sm font-extrabold sm:text-base">Trained TV Technicians</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          <section id="book" className="relative overflow-hidden bg-[#ff5c3e] px-4 py-12 text-white sm:px-8 sm:py-14 lg:px-10 lg:py-20">
            <div className="pointer-events-none absolute -left-32 -top-48 size-[34rem] rounded-full border-[70px] border-white/[.05]" />
            <div className="pointer-events-none absolute -bottom-52 left-[30%] size-[30rem] rounded-full bg-[#c33724]/20 blur-[90px]" />
            <div className="relative grid w-full gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-12 xl:gap-20">
              <motion.div {...fadeUp()} className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#611d13]">Book home service</p>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.05em] sm:mt-5 sm:text-5xl lg:text-5xl xl:text-6xl">TV not working?<br />Don’t replace it yet.</h2>
                <p className="mt-5 max-w-md text-base leading-7 text-white/80 sm:mt-6 sm:text-lg sm:leading-8">Share a few details and continue on WhatsApp. Our experts will help assess your service needs.</p>
                <div className="mt-8 flex flex-col gap-3.5 text-sm font-bold sm:mt-10 sm:gap-4">
                  <a href={`tel:${phone}`} className="flex min-w-0 items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15"><Icon name="call" className="size-4" /></span><span>{displayPhone}</span></a>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex min-w-0 items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15"><Icon name="whatsapp" className="size-4" /></span><span className="break-words">Chat on WhatsApp ({displayPhone})</span></a>
                  <a href={`mailto:${email}`} className="flex min-w-0 items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15"><Mail className="size-4" aria-hidden="true" /></span><span className="break-all sm:break-normal">{email}</span></a>
                </div>
                <div className="mt-7 w-full max-w-md overflow-hidden rounded-2xl border border-white/30 bg-[#fffdf8] text-[#142b2b] shadow-[0_20px_50px_rgba(91,24,15,0.22)]">
                  <iframe
                    src={mapEmbedUrl}
                    title="TV Experts L.B. Nagar location map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-44 w-full border-0 sm:h-48"
                  />
                  <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-[#fff0ec] text-[#ff5c3e]">
                        <MapPin className="size-4" aria-hidden="true" />
                      </span>
                      <p className="text-xs font-semibold leading-5 text-[#2b4241]">
                        {address}
                      </p>
                    </div>
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#123332] px-3 py-1.5 text-[11px] font-extrabold text-white transition hover:bg-[#ff5c3e]"
                    >
                      Open Map <Icon name="arrow" className="size-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
              <motion.div {...fadeUp(0.1)}>
                <BookingForm phone={phone} idPrefix="contact" />
              </motion.div>
            </div>
          </section>
        </main>

        <motion.div {...fadeUp(0.05)}>
          <Footer
            logoSrc={tvExpertsLogo}
          logoAlt="TV Experts — Repair, Service, Solution"
          description="Doorstep TV diagnosis and repair in L.B. Nagar and across Hyderabad for LED, LCD, Smart TV, OLED and QLED televisions."
          email={email}
          address={address}
          addressHref={mapUrl}
          copyright={`© ${new Date().getFullYear()} TV Experts, L.B. Nagar, Hyderabad. All Rights Reserved.`}
          poweredBy={[
            { label: 'Nine Media', href: 'https://www.ninemedia.co.in/' },
            { label: 'XyvorA', href: 'https://www.xyvora.co.in/' },
          ]}
          socialLinks={[
            { icon: Phone, href: `tel:${phone}`, label: `Call ${displayPhone}` },
            { icon: MessageCircle, href: whatsappUrl, label: 'WhatsApp TV Experts', external: true },
            { icon: Mail, href: `mailto:${email}`, label: `Email ${email}` },
            { icon: MapPin, href: mapUrl, label: 'L.B. Nagar Location Map', external: true },
            { icon: CalendarCheck, href: '#book', label: 'Book Home Service' },
          ]}
          columns={[
            {
              title: 'REPAIRS',
              links: [
                { label: 'Screen & Display', href: '#services', onClick: () => handleSelectService('screen-display') },
                { label: 'OLED & QLED Bonding', href: '#services', badge: 'Specialist', onClick: () => handleSelectService('oled-qled') },
                { label: 'Backlight Repair', href: '#services', onClick: () => handleSelectService('backlight-repair') },
                { label: 'Power Board Repair', href: '#services', onClick: () => handleSelectService('power-board') },
                { label: 'Motherboard & T-Con', href: '#services', onClick: () => handleSelectService('motherboard-repair') },
              ],
            },
            {
              title: 'SETUP & AUDIO',
              links: [
                { label: 'Sound & Audio Repair', href: '#services', onClick: () => handleSelectService('audio-sound') },
                { label: 'HDMI & Port Repair', href: '#services', onClick: () => handleSelectService('hdmi-port') },
                { label: 'Smart TV & Wi-Fi', href: '#services', onClick: () => handleSelectService('wifi-network') },
                { label: 'Smart TV Software', href: '#services', onClick: () => handleSelectService('smart-software') },
                { label: 'Wall Mount & Install', href: '#services', badge: 'Doorstep', onClick: () => handleSelectService('wall-mount') },
              ],
            },
            {
              title: 'EXPLORE',
              links: [
                { label: 'Home', href: '/' },
                { label: 'TV Repair Services', href: '/services' },
                { label: 'All TV Brands', href: '/brands' },
                { label: 'About Us', href: '/about' },
                { label: 'Why TV Experts', href: '#why-us' },
                { label: 'Service Process', href: '#process' },
              ],
            },
            {
              title: 'SERVICE AREAS',
              links: [
                { label: 'L.B. Nagar & Alkapuri', href: waLink('Doorstep TV repair in L.B. Nagar'), badge: 'Hub', external: true },
                { label: 'Dilsukhnagar & Kothapet', href: waLink('Doorstep TV repair in Dilsukhnagar & Kothapet'), external: true },
                { label: 'Vanasthalipuram & Nagole', href: waLink('Doorstep TV repair in Vanasthalipuram & Nagole'), external: true },
                { label: 'Uppal & Secunderabad', href: waLink('Doorstep TV repair in Uppal & Secunderabad'), external: true },
                { label: 'Madhapur, Gachibowli & KPHB', href: waLink('Doorstep TV repair in Madhapur & KPHB'), external: true },
              ],
            },
            {
              title: 'CONTACT',
              links: [
                { label: 'Contact Us', href: '/contact', badge: 'Book' },
                { label: `Call ${displayPhone}`, href: `tel:${phone}` },
                { label: 'WhatsApp Support', href: whatsappUrl, badge: 'Fast', external: true },
                { label: email, href: `mailto:${email}` },
                { label: 'Open Location Map', href: mapUrl, external: true },
              ],
            },
          ]}
            bottomLinks={[
              { label: 'Services', href: '/services' },
              { label: 'About Us', href: '/about' },
              { label: 'Contact Us', href: '/contact' },
            ]}
          />
        </motion.div>

        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="fixed bottom-20 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_35px_rgba(37,211,102,.4)] transition hover:scale-110 md:bottom-6 md:right-6" aria-label="WhatsApp TV Experts">
          <Icon name="whatsapp" className="size-7" />
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25d366]/30" />
        </a>
      </div>
    </MotionConfig>
  )
}

export default App
