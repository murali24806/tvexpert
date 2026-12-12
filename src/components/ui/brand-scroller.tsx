import type { ReactNode } from 'react'

export type TVBrandItem = {
  name: string
  specialty: string
  logo: ReactNode
}

export const MAJOR_TV_BRANDS: TVBrandItem[] = [
  {
    name: 'Samsung',
    specialty: 'QLED · Neo QLED · Crystal 4K',
    logo: (
      <svg viewBox="0 0 88 32" className="h-8 w-20 shrink-0" aria-hidden="true">
        <ellipse cx="44" cy="16" rx="41" ry="13" transform="rotate(-7 44 16)" fill="#1428A0" />
        <text
          x="44"
          y="20.2"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="0.8"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          SAMSUNG
        </text>
      </svg>
    ),
  },
  {
    name: 'LG',
    specialty: 'OLED · NanoCell · WebOS',
    logo: (
      <svg viewBox="0 0 68 32" className="h-8 w-16 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill="#A50034" />
        <path d="M16 7.5a8.5 8.5 0 1 0 8.5 8.5h-6.2" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M15.5 11v6.2h2.8" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12.3" cy="12.2" r="1.25" fill="#ffffff" />
        <text
          x="35"
          y="22"
          fill="#4A4A4A"
          fontSize="17"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          LG
        </text>
      </svg>
    ),
  },
  {
    name: 'Sony',
    specialty: 'BRAVIA · XR · Google TV',
    logo: (
      <svg viewBox="0 0 84 32" className="h-8 w-20 shrink-0" aria-hidden="true">
        <rect x="1" y="3" width="82" height="26" rx="6" fill="#111111" />
        <text
          x="42"
          y="21.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="15"
          fontWeight="800"
          letterSpacing="2.2"
          fontFamily="Georgia, Times New Roman, serif"
        >
          SONY
        </text>
      </svg>
    ),
  },
  {
    name: 'TCL',
    specialty: 'QLED · Mini-LED · 4K UHD',
    logo: (
      <svg viewBox="0 0 66 32" className="h-8 w-16 shrink-0" aria-hidden="true">
        <rect x="2" y="3" width="62" height="26" rx="5" fill="#E30613" />
        <text
          x="33"
          y="22"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="16"
          fontWeight="900"
          letterSpacing="1.2"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          TCL
        </text>
      </svg>
    ),
  },
  {
    name: 'Hisense',
    specialty: 'ULED · Laser · Smart TV',
    logo: (
      <svg viewBox="0 0 88 32" className="h-8 w-20 shrink-0" aria-hidden="true">
        <rect x="1" y="3" width="86" height="26" rx="6" fill="#00A699" />
        <text
          x="44"
          y="20.8"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="13.5"
          fontWeight="800"
          letterSpacing="0.4"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          Hisense
        </text>
      </svg>
    ),
  },
  {
    name: 'Panasonic',
    specialty: '4K HDR · Android LED',
    logo: (
      <svg viewBox="0 0 96 32" className="h-8 w-22 shrink-0" aria-hidden="true">
        <rect x="1" y="3" width="94" height="26" rx="6" fill="#0052A5" />
        <text
          x="48"
          y="20.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="0.3"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          Panasonic
        </text>
      </svg>
    ),
  },
  {
    name: 'Philips',
    specialty: 'Ambilight · OLED · LED',
    logo: (
      <svg viewBox="0 0 88 32" className="h-8 w-20 shrink-0" aria-hidden="true">
        <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h19A1.5 1.5 0 0 1 26 5.5v10.2c0 6-5.2 10.2-11 12.1-5.8-1.9-11-6.1-11-12.1V5.5Z" fill="#0B5ED7" />
        <path d="M7.5 16.2c2.5-1.4 5-1.4 7.5 0s5 1.4 7.5 0" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M7.5 20c2.5-1.2 5-1.2 7.5 0s5 1.2 7.5 0" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="15" cy="9.5" r="1.4" fill="#ffffff" />
        <circle cx="10.5" cy="11.5" r="1" fill="#ffffff" />
        <circle cx="19.5" cy="11.5" r="1" fill="#ffffff" />
        <text
          x="31"
          y="21"
          fill="#0B5ED7"
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="0.6"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          PHILIPS
        </text>
      </svg>
    ),
  },
]

export const SMART_TV_BRANDS: TVBrandItem[] = [
  {
    name: 'Xiaomi Mi',
    specialty: 'Mi TV · PatchWall · QLED',
    logo: (
      <svg viewBox="0 0 40 32" className="h-8 w-10 shrink-0" aria-hidden="true">
        <rect x="4" y="1" width="30" height="30" rx="9" fill="#FF6900" />
        <path d="M11 22V12.5c0-1.2.8-2 2.2-2h6.3c1.6 0 2.5.9 2.5 2.5V22h-2.8v-8.4c0-.5-.3-.8-.8-.8h-4.6V22H11Zm4.5 0v-6.5h2.3V22h-2.3Zm9.2 0V10.5h2.8V22h-2.8Z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    name: 'OnePlus',
    specialty: 'U / Y / Q Series Smart TV',
    logo: (
      <svg viewBox="0 0 40 32" className="h-8 w-10 shrink-0" aria-hidden="true">
        <path d="M7 4h15v2.8H9.8v18.4h18.4V15H31v13H7V4Z" fill="#EB0028" />
        <path d="M26 2h2.6v3.4H32V8h-3.4v3.4H26V8h-3.4V5.4H26V2Z" fill="#EB0028" />
        <path d="M17.5 11.5h2.6V22h-2.6v-7.8l-2 .9v-2l2.6-1.6Z" fill="#EB0028" />
      </svg>
    ),
  },
  {
    name: 'Vu',
    specialty: 'GloLED · Masterpiece 4K',
    logo: (
      <svg viewBox="0 0 48 32" className="h-8 w-12 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="44" height="28" rx="7" fill="#142B2B" />
        <text
          x="24"
          y="22"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="16"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          Vu
        </text>
      </svg>
    ),
  },
  {
    name: 'Toshiba',
    specialty: 'REGZA · C350 · Smart TV',
    logo: (
      <svg viewBox="0 0 84 32" className="h-8 w-20 shrink-0" aria-hidden="true">
        <rect x="1" y="3" width="82" height="26" rx="5" fill="#E60012" />
        <text
          x="42"
          y="21"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="13.5"
          fontWeight="900"
          letterSpacing="1"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          TOSHIBA
        </text>
      </svg>
    ),
  },
  {
    name: 'Haier',
    specialty: 'LED · 4K UHD · Android TV',
    logo: (
      <svg viewBox="0 0 72 32" className="h-8 w-18 shrink-0" aria-hidden="true">
        <rect x="1" y="3" width="70" height="26" rx="6" fill="#005AAA" />
        <text
          x="36"
          y="21"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="15"
          fontWeight="800"
          fontStyle="italic"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          Haier
        </text>
      </svg>
    ),
  },
  {
    name: 'Realme',
    specialty: 'Smart TV · SLED · 4K',
    logo: (
      <svg viewBox="0 0 80 32" className="h-8 w-20 shrink-0" aria-hidden="true">
        <rect x="1" y="3" width="78" height="26" rx="6" fill="#FFC915" />
        <text
          x="40"
          y="21"
          textAnchor="middle"
          fill="#111111"
          fontSize="14"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          realme
        </text>
      </svg>
    ),
  },
  {
    name: 'Kodak & BPL',
    specialty: 'HD · FHD · Smart LED',
    logo: (
      <svg viewBox="0 0 78 32" className="h-8 w-19 shrink-0" aria-hidden="true">
        <rect x="1" y="3" width="76" height="26" rx="6" fill="#FFB800" />
        <text
          x="39"
          y="20.8"
          textAnchor="middle"
          fill="#D71920"
          fontSize="13.5"
          fontWeight="900"
          letterSpacing="0.5"
          fontFamily="Plus Jakarta Sans, Manrope, sans-serif"
        >
          KODAK
        </text>
      </svg>
    ),
  },
]

type ScrollerProps = {
  brands?: TVBrandItem[]
  waLink?: (service?: string) => string
  durationSeconds?: number
}

function MarqueeRow({
  brands,
  reverse = false,
  waLink,
  durationSeconds = 38,
}: ScrollerProps & { reverse?: boolean }) {
  const items = brands ?? (reverse ? SMART_TV_BRANDS : MAJOR_TV_BRANDS)

  return (
    <div
      style={{ '--duration': `${durationSeconds}s` } as React.CSSProperties}
      className="group flex max-w-full flex-row overflow-hidden py-2 [--gap:1rem] [gap:var(--gap)] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:[--gap:1.25rem]"
    >
      {Array(4)
        .fill(0)
        .map((_, copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx > 0}
            className={`flex shrink-0 flex-row justify-around [gap:var(--gap)] group-hover:[animation-play-state:paused] ${
              reverse ? 'animate-marquee-reverse' : 'animate-marquee'
            }`}
          >
            {items.map((brand) => {
              const cardContent = (
                <>
                  <div className="flex items-center justify-center rounded-xl bg-white px-1.5 py-1">
                    {brand.logo}
                  </div>
                  <span className="min-w-0 text-left">
                    <span className="block font-display text-sm font-extrabold text-[#142b2b] sm:text-base">
                      {brand.name}
                    </span>
                    <span className="block whitespace-nowrap text-[11px] font-medium text-[#647271]">
                      {brand.specialty}
                    </span>
                  </span>
                </>
              )

              const cardClass =
                'flex min-w-[235px] items-center gap-3 rounded-2xl border border-[#e5e8ec] bg-white px-4 py-3 shadow-[0_6px_20px_rgba(20,43,43,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-[#ff5c3e]/45 hover:shadow-[0_12px_28px_rgba(20,43,43,0.09)] sm:min-w-[255px] sm:px-5'

              return waLink ? (
                <a
                  key={`${copyIdx}-${brand.name}`}
                  href={waLink(`${brand.name} TV repair & service`)}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={copyIdx > 0 ? -1 : undefined}
                  className={cardClass}
                >
                  {cardContent}
                </a>
              ) : (
                <div key={`${copyIdx}-${brand.name}`} className={cardClass}>
                  {cardContent}
                </div>
              )
            })}
          </div>
        ))}
    </div>
  )
}

export const BrandScroller = ({ brands = MAJOR_TV_BRANDS, waLink, durationSeconds = 38 }: ScrollerProps) => (
  <MarqueeRow brands={brands} waLink={waLink} durationSeconds={durationSeconds} />
)

export const BrandScrollerReverse = ({ brands = SMART_TV_BRANDS, waLink, durationSeconds = 40 }: ScrollerProps) => (
  <MarqueeRow brands={brands} reverse waLink={waLink} durationSeconds={durationSeconds} />
)
