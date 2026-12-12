import { FormEvent, useState } from 'react'
import { Cpu, Home as HomeIcon, SearchCheck, ShieldCheck, Sparkles, Tv, Wrench } from 'lucide-react'
import { MotionConfig, motion } from 'motion/react'
import heroImage from './assets/tv-technician.png'
import slideBrands from './assets/slide-brands.jpg'
import slideDoorstep from './assets/slide-doorstep.jpg'
import slideRepair from './assets/slide-repair.jpg'
import Home from './Home'
import { BrandScroller, BrandScrollerReverse } from '@/components/ui/brand-scroller'
import { ServiceProcessTracker } from '@/components/ui/service-process-tracker'
import { TVServiceShelf } from '@/components/ui/tv-service-shelf'

const phone = '+918809512270'
const displayPhone = '+91 88095 12270'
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

const waLink = (service?: string) =>
  service
    ? `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(`Hello TV Experts, I need help with: ${service}. My TV brand is ______.`)}`
    : whatsappUrl

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
})

function App() {
  const [submitted, setSubmitted] = useState(false)

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const text = [
      'Hello TV Experts, I need TV repair/service.',
      '',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `TV brand: ${data.get('brand')}`,
      `TV model: ${data.get('model') || 'Not provided'}`,
      `Problem: ${data.get('problem')}`,
      `Location: ${data.get('location')}`,
    ].join('\n')
    setSubmitted(true)
    window.open(`https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f5f3ed] text-[#142b2b]">
        <Home phone={phone} waLink={waLink} />

        <main>
          <section id="services" className="relative overflow-hidden bg-white px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
            <div className="pointer-events-none absolute -right-44 top-24 size-[34rem] rounded-full border border-[#eceeed]" />
            <div className="pointer-events-none absolute -right-24 top-44 size-[22rem] rounded-full border border-[#eceeed]" />
            <div className="mx-auto max-w-[1320px]">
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
                <TVServiceShelf waLink={waLink} />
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

          <section id="brands" className="relative overflow-hidden border-t border-[#eee] bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            <div className="mx-auto max-w-[1320px]">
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

          <section id="why-us" className="relative overflow-hidden border-t border-[#eee] bg-white px-5 py-12 text-[#142b2b] sm:px-8 lg:px-12 lg:py-16">
            <div className="relative mx-auto max-w-[1320px]">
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

        <section id="process" className="border-t border-[#eee] bg-white px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-[1320px]">
            <div className="text-center">
              <p className="eyebrow">Simple service process</p>
              <h2 className="section-title">From faulty to fixed.</h2>
              <p className="mx-auto mt-4 max-w-xl leading-7 text-[#647271]">No confusing jargon or surprise work. You approve the recommended service before we begin.</p>
            </div>
            <div className="mt-10">
              <ServiceProcessTracker />
            </div>
          </div>
        </section>

          <section id="about" className="border-t border-[#eee] bg-white px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
            <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[.98fr_1.02fr] lg:gap-12">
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

          <section id="book" className="relative overflow-hidden bg-[#ff5c3e] px-5 py-14 text-white sm:px-8 lg:px-12 lg:py-20">
            <div className="pointer-events-none absolute -left-32 -top-48 size-[34rem] rounded-full border-[70px] border-white/[.05]" />
            <div className="pointer-events-none absolute -bottom-52 left-[30%] size-[30rem] rounded-full bg-[#c33724]/20 blur-[90px]" />
            <div className="relative mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
              <motion.div {...fadeUp()}>
                <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#611d13]">Book home service</p>
                <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.055em] sm:text-5xl lg:text-6xl">TV not working?<br />Don’t replace it yet.</h2>
                <p className="mt-6 max-w-md text-lg leading-8 text-white/75">Share a few details and continue on WhatsApp. Our experts will help assess your service needs.</p>
                <div className="mt-10 flex flex-col gap-4 text-sm font-bold">
                  <a href={`tel:${phone}`} className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-white/15"><Icon name="call" className="size-4" /></span>{displayPhone}</a>
                  <a href={whatsappUrl} className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-white/15"><Icon name="whatsapp" className="size-4" /></span>Chat on WhatsApp</a>
                </div>
              </motion.div>
              <motion.form {...fadeUp(0.1)} onSubmit={submitForm} className="relative min-w-0 rounded-[2rem] border border-white/60 bg-[#fffdf8] p-6 text-[#142b2b] shadow-[0_30px_80px_rgba(91,24,15,.28)] sm:p-9">
                <div className="mb-7 flex items-center justify-between border-b border-[#e6e8e1] pb-5">
                  <div><p className="font-display text-lg font-extrabold">Tell us about your TV</p><p className="mt-1 text-xs text-[#7a8683]">Usually takes less than a minute</p></div>
                  <span className="grid size-11 place-items-center rounded-2xl bg-[#e9f2b9] text-[#2c4a36]"><Icon name="tools" className="size-5" /></span>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="field-label">Your name<input required name="name" className="field" placeholder="Full name" /></label>
                  <label className="field-label">Phone number<input required name="phone" type="tel" className="field" placeholder="+91" /></label>
                  <label className="field-label">TV brand<input required name="brand" className="field" placeholder="e.g. Samsung" /></label>
                  <label className="field-label">TV model <span className="font-normal text-[#89918e]">(optional)</span><input name="model" className="field" placeholder="Model number" /></label>
                  <label className="field-label sm:col-span-2">Problem / issue<textarea required name="problem" className="field min-h-28 resize-none" placeholder="Tell us what is happening with your TV" /></label>
                  <label className="field-label sm:col-span-2">Your location<input required name="location" className="field" placeholder="Area, city or pin code" /></label>
                </div>
                <button className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#123332] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#1c4c49]">
                  {submitted ? 'Continue on WhatsApp' : 'Request service'} <Icon name="arrow" className="size-4" />
                </button>
                <p className="mt-4 text-center text-xs text-[#7a8683]">Submitting opens WhatsApp with your service details.</p>
              </motion.form>
            </div>
          </section>
        </main>

        <footer className="bg-[#0c2524] px-5 pb-28 pt-14 text-white sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-[#ff5c3e]"><Icon name="display" className="size-4" /></span><span className="font-display font-extrabold">TV EXPERTS</span></div>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/45">Professional TV repair and service for all major brands, technologies and common faults.</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-white/65">
              <a href="#services">Services</a><a href="#brands">All TV Brands</a><a href="#why-us">Why us</a><a href="#process">Process</a><a href="#book">Book service</a>
            </div>
            <p className="text-xs text-white/35">© {new Date().getFullYear()} TV Experts. All rights reserved.</p>
          </div>
        </footer>

        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="fixed bottom-20 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_35px_rgba(37,211,102,.4)] transition hover:scale-110 md:bottom-6 md:right-6" aria-label="WhatsApp TV Experts">
          <Icon name="whatsapp" className="size-7" />
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25d366]/30" />
        </a>
      </div>
    </MotionConfig>
  )
}

export default App
