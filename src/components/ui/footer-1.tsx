import type { FC } from 'react'
import type { LucideIcon } from 'lucide-react'

export interface FooterLink {
  label: string
  href: string
  badge?: string
  external?: boolean
  onClick?: () => void
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface SocialLink {
  icon: LucideIcon
  href: string
  label: string
  external?: boolean
}

export interface FooterProps {
  logoSrc: string
  logoAlt: string
  description: string
  email?: string
  address?: string
  addressHref?: string
  columns: FooterColumn[]
  socialLinks: SocialLink[]
  bottomLinks?: FooterLink[]
  copyright?: string
  poweredBy?: string | { label: string; href: string }[]
}

export const Footer: FC<FooterProps> = ({
  logoSrc,
  logoAlt,
  description,
  email,
  address,
  addressHref,
  columns,
  socialLinks,
  bottomLinks = [],
  copyright = `© ${new Date().getFullYear()} TV Experts. All Rights Reserved.`,
  poweredBy,
}) => {
  return (
    <footer className="w-full border-t border-[#e5e9e7] bg-white text-[#142b2b]">
      <div className="w-full px-5 pb-28 pt-12 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Logo + Description + Address + Quick Contact Links */}
          <div className="flex flex-col gap-4 lg:w-[28%]">
            <a href="#top" className="inline-flex w-fit items-center">
              <img
                src={logoSrc}
                alt={logoAlt}
                className="h-9 w-auto object-contain sm:h-10"
              />
            </a>
            <p className="max-w-sm text-sm leading-6 text-[#526262]">{description}</p>
            {email && (
              <a
                href={`mailto:${email}`}
                className="w-fit text-xs font-bold text-[#123332] transition hover:text-[#ff5c3e]"
              >
                {email}
              </a>
            )}
            {address && (
              <a
                href={addressHref || '#book'}
                target={addressHref ? '_blank' : undefined}
                rel={addressHref ? 'noreferrer' : undefined}
                className="max-w-sm text-xs font-semibold leading-5 text-[#3c504f] transition hover:text-[#ff5c3e]"
              >
                {address}
              </a>
            )}
            <div className="mt-1 flex flex-wrap items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="grid size-9 place-items-center rounded-full border border-[#e3e8e5] bg-[#f7faf8] text-[#142b2b] transition hover:border-[#ff5c3e] hover:bg-[#ff5c3e] hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-1 gap-8 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:w-[68%] lg:grid-cols-5">
            {columns.map((col) => (
              <div key={col.title} className="flex min-w-0 flex-col space-y-2.5">
                <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#142b2b]">
                  {col.title}
                </h4>
                {col.links.map(({ label, href, badge, external, onClick }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    onClick={
                      onClick
                        ? (e) => {
                            e.preventDefault()
                            onClick()
                          }
                        : undefined
                    }
                    className="inline-flex min-w-0 flex-wrap items-center gap-1.5 text-sm text-[#526262] transition hover:text-[#ff5c3e]"
                  >
                    <span className="break-words">{label}</span>
                    {badge && (
                      <span className="rounded bg-[#d5ed6e] px-1.5 py-0.5 text-[10px] font-extrabold text-[#123332]">
                        {badge}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#e5e9e7] pt-6 text-center text-xs text-[#647271] md:flex-row md:text-left">
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:flex-wrap sm:gap-x-3 md:items-center">
            <p>{copyright}</p>
            {poweredBy && (
              <p className="text-[#4d5e5d]">
                <span className="hidden sm:inline" aria-hidden="true">· </span>
                Powered by{' '}
                {typeof poweredBy === 'string' ? (
                  <span className="font-bold text-[#142b2b]">{poweredBy}</span>
                ) : (
                  poweredBy.map((item, idx) => (
                    <span key={item.label}>
                      {idx > 0 && ' & '}
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#142b2b] underline-offset-2 transition hover:text-[#ff5c3e] hover:underline"
                      >
                        {item.label}
                      </a>
                    </span>
                  ))
                )}
              </p>
            )}
          </div>
          {bottomLinks.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-5 font-semibold">
              {bottomLinks.map(({ label, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="transition hover:text-[#142b2b] hover:underline"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}

export default Footer
