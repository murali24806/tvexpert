import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import slideBrands from './assets/slide-brands.jpg'
import slideDoorstep from './assets/slide-doorstep.jpg'
import slideRepair from './assets/slide-repair.jpg'
import promiseDiagnosis from './assets/promises/diagnosis.jpg'
import promisePricing from './assets/promises/pricing.jpg'
import promiseRepairFirst from './assets/promises/repair-first.jpg'
import promiseTechnicians from './assets/promises/technicians.jpg'
import tvExpertsLogo from './assets/tv-experts-logo.png'
import { POPULAR_SEARCHES, SEARCH_CATALOG, searchServices } from './searchServices'

const svg = (d: React.ReactNode, c = 'size-5') => (
  <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const I = {
  search: (c?: string) => svg(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>, c),
  call: (c?: string) => svg(<path d="M7.2 3.4 9.5 7c.3.5.2 1.1-.2 1.5l-1.4 1.2a14.5 14.5 0 0 0 6.4 6.4l1.2-1.4c.4-.4 1-.5 1.5-.2l3.6 2.3c.5.3.7.9.5 1.4l-.7 2.1c-.2.5-.7.9-1.3.9C10.2 21.2 2.8 13.8 2.8 4.9c0-.6.4-1.1.9-1.3l2.1-.7c.5-.2 1.1 0 1.4.5Z" />, c),
  check: (c?: string) => svg(<path d="m5 12 4 4L19 6" />, c),
  arrow: (c?: string) => svg(<path d="M5 12h14M13 6l6 6-6 6" />, c),
  home: (c?: string) => svg(<><path d="m3 11 9-7 9 7" /><path d="M5 10v10h14V10" /></>, c),
  grid: (c?: string) => svg(<><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>, c),
  book: (c?: string) => svg(<><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></>, c),
  close: (c?: string) => svg(<path d="M18 6 6 18M6 6l12 12" />, c),
  pin: (c?: string) => svg(<><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" /><circle cx="12" cy="11" r="2.2" /></>, c),
}

const repairs = [
  ['📺', 'LED & LCD Repair', 'screen-display'],
  ['🖥️', 'OLED & QLED Repair', 'oled-qled'],
  ['💡', 'Backlight Repair', 'backlight-repair'],
  ['🔌', 'Power Board Repair', 'power-board'],
  ['🔊', 'Sound & Audio', 'audio-sound'],
  ['📶', 'Smart TV & Wi-Fi', 'wifi-network'],
] as const
const extras = [
  ['🛠️', 'Wall Mount & Install', 'wall-mount'],
  ['🔍', 'TV Inspection', 'tv-inspection'],
] as const
const promises = [
  {
    img: promiseTechnicians,
    alt: 'Trained and experienced technician inspecting a television',
    label: 'Trained & experienced\ntechnicians',
  },
  {
    img: promiseDiagnosis,
    alt: 'Close-up of television main circuit board during diagnosis',
    label: 'Clear diagnosis before any\nrepair',
  },
  {
    img: promisePricing,
    alt: 'Precision TV repair toolkit and diagnostic multimeter',
    label: 'Transparent pricing,\napproved by you',
  },
  {
    img: promiseRepairFirst,
    alt: 'Technician repairing television electronics carefully by hand',
    label: 'Repair-first, replace only if\nneeded',
  },
]

const slides = [
  { headerBg: 'bg-[#0e3b40]', bg: 'bg-[#0e3b40]', scrim: 'from-[#0e3b40]/85 via-[#0e3b40]/35 to-transparent', kicker: 'TV repair at home', title: 'Expert technicians\nat your doorstep', img: slideDoorstep, pos: 'object-[70%_20%]' },
  { headerBg: 'bg-[#0b1f1f]', bg: 'bg-[#0b1f1f]', scrim: 'from-[#0b1f1f]/85 via-[#0b1f1f]/35 to-transparent', kicker: 'All major brands', title: 'LED · LCD · Smart\nOLED · QLED', img: slideBrands, pos: 'object-[68%_center]' },
  { headerBg: 'bg-[#7f2213]', bg: 'bg-[#7f2213]', scrim: 'from-[#6e1c10]/85 via-[#7f2213]/35 to-transparent', kicker: 'Repair before replacement', title: 'Fix it. Don’t\nreplace it.', img: slideRepair, pos: 'object-[65%_center]' },
]

type Props = {
  phone: string
  waLink: (service?: string) => string
  onSelectService: (serviceId?: string) => void
  activeNav?: 'Home' | 'Services' | 'Book'
}

function Tile({ emoji, label, onClick, delay = 0 }: { emoji: string; label: string; onClick: () => void; delay?: number }) {
  return (
    <motion.a
      href="#services"
      onClick={(e) => {
        e.preventDefault()
        onClick()
      }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      className="group flex cursor-pointer flex-col items-center text-center"
    >
      <span className="grid aspect-[4/3] w-full place-items-center rounded-xl bg-gradient-to-b from-[#f1f1f1] to-white text-4xl transition group-hover:shadow-md md:text-5xl">{emoji}</span>
      <span className="mt-2 text-xs leading-tight text-[#2b2b2b] md:text-sm">{label}</span>
    </motion.a>
  )
}

export default function Home({ phone, waLink, onSelectService, activeNav = 'Home' }: Props) {
  const [i, setI] = useState(0)
  const [q, setQ] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(-1)
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const onOutside = (e: MouseEvent | TouchEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false)
        setActiveIdx(-1)
      }
    }
    document.addEventListener('mousedown', onOutside)
    document.addEventListener('touchstart', onOutside)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      document.removeEventListener('touchstart', onOutside)
    }
  }, [])

  const trimmed = q.trim()
  const hits = trimmed ? searchServices(trimmed) : []
  const fallbackHits = trimmed && hits.length === 0 ? [SEARCH_CATALOG[12], SEARCH_CATALOG[3], SEARCH_CATALOG[6]] : []
  const visibleHits = hits.length > 0 ? hits : fallbackHits
  const resultHref = (title: string) =>
    waLink(trimmed && !title.toLowerCase().includes(trimmed.toLowerCase()) ? `${title} (${trimmed})` : title)

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setSearchOpen(false)
      setActiveIdx(-1)
      e.currentTarget.blur()
      return
    }
    if (!trimmed) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSearchOpen(true)
      setActiveIdx((prev) => (prev + 1) % visibleHits.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSearchOpen(true)
      setActiveIdx((prev) => (prev <= 0 ? visibleHits.length - 1 : prev - 1))
    } else if (e.key === 'Enter' && visibleHits.length > 0) {
      e.preventDefault()
      const chosen = visibleHits[activeIdx >= 0 ? activeIdx : 0]
      window.open(resultHref(chosen.title), '_blank', 'noopener,noreferrer')
      setSearchOpen(false)
    }
  }

  const search = (
    <div ref={searchRef} className="relative w-full">
      <label className="flex items-center gap-3 rounded-full border border-white/20 bg-white px-4 py-2.5 text-[#222] shadow-sm md:rounded-xl md:border-[#e3e3e3] md:shadow-none">
        {I.search('size-5 shrink-0 text-[#555]')}
        <input
          value={q}
          onFocus={() => setSearchOpen(true)}
          onChange={(e) => {
            setQ(e.target.value)
            setSearchOpen(true)
            setActiveIdx(-1)
          }}
          onKeyDown={handleSearchKeyDown}
          placeholder="Search for a service (e.g. speaker, HDMI, black screen)"
          aria-label="Search for a TV service or issue"
          className="w-full bg-transparent text-sm outline-none placeholder:text-[#777]"
        />
        {q && (
          <button
            type="button"
            onClick={() => {
              setQ('')
              setActiveIdx(-1)
              setSearchOpen(true)
            }}
            aria-label="Clear search"
            className="grid size-6 shrink-0 place-items-center rounded-full text-[#777] hover:bg-[#f2f2f2] hover:text-[#111]"
          >
            {I.close('size-4')}
          </button>
        )}
      </label>
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full z-50 mt-2 max-h-80 overflow-y-auto rounded-2xl border border-[#eee] bg-white text-sm text-[#222] shadow-2xl"
          >
            {!trimmed ? (
              <div className="p-3.5">
                <p className="mb-2.5 px-1 text-[11px] font-bold uppercase tracking-wider text-[#777]">Popular searches</p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setQ(term)
                        setActiveIdx(-1)
                        setSearchOpen(true)
                      }}
                      className="rounded-full border border-[#e5e5e5] bg-[#f8f8f8] px-3 py-1.5 text-xs font-medium text-[#222] transition hover:border-[#0e3b40] hover:bg-[#0e3b40] hover:text-white"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <p className="border-b border-[#f3f3f3] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#777]">
                  {hits.length > 0 ? 'Related services & suggestions' : `No exact match for “${trimmed}” — suggested help`}
                </p>
                {visibleHits.map((item, idx) => (
                  <a
                    key={item.title}
                    href={resultHref(item.title)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setSearchOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 transition ${idx === activeIdx ? 'bg-[#f2f6f6]' : 'hover:bg-[#f6f6f6]'}`}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f3f5f5] text-lg">{item.emoji}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-[#111]">{item.title}</span>
                      <span className="block truncate text-xs text-[#666]">{item.subtitle}</span>
                    </span>
                    {I.arrow('size-4 shrink-0 text-[#888]')}
                  </a>
                ))}
                <a
                  href={waLink(trimmed)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between border-t border-[#f3f3f3] bg-[#fafafa] px-4 py-3 text-xs font-semibold text-[#e54e34] hover:bg-[#fff4f1]"
                >
                  <span>Ask directly on WhatsApp about “{trimmed}”</span>
                  {I.arrow('size-4')}
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )

  return (
    <div id="top" className="bg-white text-[#0f0f0f]">
      <header className={`sticky top-0 z-30 text-white transition-colors duration-700 md:border-b md:border-[#eee] md:bg-white md:text-[#0f0f0f] ${slides[i].headerBg}`}>
        <div className="flex w-full flex-col gap-2.5 px-3 pb-3 pt-2.5 sm:px-6 md:flex-row md:items-center md:gap-6 md:px-8 md:py-4 lg:px-10">
          <div className="flex w-full items-center justify-between gap-2 md:contents">
            <a
              href="/"
              className="flex min-w-0 shrink items-center rounded-lg bg-white/95 px-2 py-1 shadow-sm md:order-1 md:shrink-0 md:rounded-none md:bg-transparent md:p-0 md:shadow-none"
            >
              <img
                src={tvExpertsLogo}
                alt="TV Experts — Repair, Service, Solution"
                className="h-5 w-auto max-w-[165px] object-contain sm:h-7 sm:max-w-none md:h-9 lg:h-10"
              />
            </a>
            <div className="hidden shrink-0 items-center gap-1.5 md:order-2 md:flex">
              {I.pin('size-4 shrink-0 text-[#ff5c3e]')}
              <p className="font-display text-sm font-bold leading-tight text-[#142b2b] md:text-base">L.B.Nagar, Hyderabad</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 md:order-4">
              <a href={`tel:${phone}`} aria-label="Call TV Experts" className="grid size-8 place-items-center rounded-full bg-white text-[#0f0f0f] transition hover:bg-[#f5f5f5] sm:size-10 md:border md:border-[#e3e3e3]">{I.call('size-4 sm:size-5')}</a>
              <a href="/contact" className="inline-flex h-8 items-center whitespace-nowrap rounded-full bg-[#ff5c3e] px-3 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#e54e34] sm:h-10 sm:px-4 sm:text-xs md:px-5 md:text-sm">Book Now</a>
            </div>
          </div>
          <div className="w-full md:order-3 md:mx-auto md:max-w-2xl md:flex-1">{search}</div>
        </div>
      </header>

      <section className="grid w-full grid-cols-1 gap-6 px-4 pb-10 sm:px-6 md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-8 md:gap-y-7 md:px-8 md:pt-6 lg:px-10">
        <h1 className="sr-only">TV Experts Hyderabad – TV Repair &amp; Service for All Brands in L.B. Nagar &amp; Hyderabad</h1>
        {/* Banner carousel */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="order-first -mx-4 min-w-0 sm:mx-0 md:order-none md:col-start-1 md:row-start-1"
        >
          <div className="relative overflow-hidden bg-[#0b1f1f] sm:rounded-2xl">
            <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
              {slides.map((s, idx) => (
                <div key={s.kicker} className={`relative flex h-56 w-full shrink-0 items-center overflow-hidden p-6 text-white sm:h-64 md:h-72 md:p-8 lg:h-80 ${s.bg}`}>
                  <img
                    src={s.img}
                    alt=""
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[4000ms] ease-out ${s.pos} ${idx === i ? 'scale-105' : 'scale-100'}`}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${s.scrim}`} />
                  <div className="relative max-w-[85%] sm:max-w-[75%] md:max-w-[70%]">
                    <p className="text-base font-bold sm:text-lg md:text-2xl">{s.kicker}</p>
                    <p className="mt-1 whitespace-pre-line font-display text-xl font-extrabold leading-tight sm:text-2xl md:text-3xl">{s.title}</p>
                    <a href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold sm:text-base md:text-lg">Book now {I.arrow('size-5')}</a>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-3 right-4 flex gap-1.5">
              {slides.map((s, n) => (
                <button key={s.kicker} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className={`h-1 rounded-full transition-all ${n === i ? 'w-6 bg-white' : 'w-3 bg-white/50'}`} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Service grid */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 md:col-start-2 md:row-span-2 md:row-start-1 md:self-start md:rounded-2xl md:border md:border-[#e8e8e8] md:p-7"
        >
          <p className="mb-4 text-base font-semibold md:text-lg">What are you looking for?</p>
          <div className="grid grid-cols-3 gap-x-3 gap-y-5">
            {repairs.map(([e, l, id], idx) => <Tile key={l} emoji={e} label={l} onClick={() => onSelectService(id)} delay={0.04 * idx} />)}
          </div>
          <p className="mb-4 mt-7 text-base font-semibold md:text-lg">Installation & more</p>
          <div className="grid grid-cols-3 gap-x-3 gap-y-5">
            {extras.map(([e, l, id], idx) => <Tile key={l} emoji={e} label={l} onClick={() => onSelectService(id)} delay={0.24 + 0.04 * idx} />)}
          </div>
        </motion.div>

        {/* Promises */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-[#eee] pt-8 md:col-start-1 md:row-start-2 md:self-start md:pt-7"
        >
          <h2 className="text-center font-display text-2xl font-extrabold tracking-tight text-[#12263f] md:text-[26px]">Our promises</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-5">
            {promises.map((p, idx) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center text-center"
              >
                <div className="size-24 rounded-full border-2 border-[#b9c8dc] bg-white p-1 shadow-[0_6px_18px_rgba(18,38,63,0.08)] transition duration-300 group-hover:border-[#8fa8c8] group-hover:shadow-[0_10px_24px_rgba(18,38,63,0.13)] sm:size-28 md:size-24 xl:size-28">
                  <img
                    src={p.img}
                    alt={p.alt}
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-xs font-bold leading-snug text-[#12263f] sm:whitespace-pre-line sm:text-sm md:text-[15px]">
                  {p.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#eee] bg-white/95 py-2 text-[11px] text-[#777] backdrop-blur-md md:inset-x-auto md:bottom-4 md:left-1/2 md:w-[560px] md:-translate-x-1/2 md:rounded-2xl md:border md:shadow-xl">
        {[['Home', '/', I.home], ['Services', '/services', I.grid], ['Book', '/contact', I.book], ['Call', `tel:${phone}`, I.call]].map(([l, h, ic]) => {
          const isActive = activeNav === l
          return (
            <a
              key={l as string}
              href={h as string}
              onClick={l === 'Services' ? (e) => { e.preventDefault(); onSelectService() } : undefined}
              className={`relative flex flex-col items-center gap-1 py-1 transition-colors duration-200 ${isActive ? 'font-bold text-[#0f0f0f]' : 'hover:text-[#0f0f0f]'}`}
            >
              {isActive && (
                <motion.span
                  layoutId="bottom-nav-pill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute -top-2 h-0.5 w-8 rounded-full bg-[#ff5c3e]"
                />
              )}
              {(ic as (c?: string) => React.ReactNode)('size-5')}{l as string}
            </a>
          )
        })}
      </nav>
    </div>
  )
}
