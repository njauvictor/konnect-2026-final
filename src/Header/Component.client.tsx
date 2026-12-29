'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Facebook, Instagram, Mail, MapPin, MenuIcon, Phone, XIcon, type LucideIcon } from 'lucide-react'

import type { Header } from '@/payload-types'
import type { BrandTheme } from '@/brandThemes'

import { Logo } from '@/components/Logo/Logo'
import { KonnectWordmark } from '@/components/KonnectWordmark'
import { CONTACT } from '@/utilities/contact'
import { HeaderNav } from './Nav'
import { HeaderNavItem } from './NavItem'

interface HeaderClientProps {
  brandTheme: BrandTheme
  data: Header
}

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
)

const marqueeItems: { href?: string; icon: LucideIcon | null; text: string }[] = [
  { icon: MapPin, text: 'Ruaraka Close, Opposite Dog Section Main Gate, Nakuru' },
  { icon: Phone, text: '0730-988-111', href: 'tel:+254730988111' },
  { icon: Phone, text: '0709-665-810', href: 'tel:+254709665810' },
  { icon: Mail, text: 'cservice@konnected.co.ke' },
  { icon: null, text: 'Premium Fibre Internet' },
  { icon: null, text: 'Fast & Reliable Connectivity' },
  { icon: null, text: 'Konnect Data Networks' },
] as const

const socialLinks = [
  { color: '#1877F2', href: '#', icon: Facebook, label: 'Facebook' },
  { color: '#E4405F', href: '#', icon: Instagram, label: 'Instagram' },
  { color: '#25D366', href: CONTACT.whatsappBase, icon: WhatsAppIcon, label: 'WhatsApp' },
  { color: '#EA4335', href: 'mailto:cservice@konnected.co.ke', icon: Mail, label: 'Email' },
] as const

export const HeaderClient: React.FC<HeaderClientProps> = ({ brandTheme, data }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setHeaderTheme(null)
    setMenuOpen(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  /* Konnect header is always light — ignore hero-driven theme switching */
  useEffect(() => {
    setTheme('light')
  }, [])

  if (brandTheme === 'konnect') {
    const navItems = data?.navItems || []

    return (
      <header
        className="konnect-header container z-30"
        data-over-hero={pathname === '/' && brandTheme !== 'konnect' ? 'true' : undefined}
        {...(theme ? { 'data-theme': theme } : {})}
        {...(scrolled ? { 'data-scrolled': 'true' } : {})}
      >
        <div className="konnect-header__shell">
          <Link aria-label="Konnect home" className="konnect-header__brand" href="/">
            <KonnectWordmark />
          </Link>

          <div aria-label="Social links" className="konnect-header__social">
            {socialLinks.map(({ color, href, icon: Icon, label }) => (
              <a
                aria-label={label}
                href={href}
                key={label}
                rel="noreferrer"
                style={{ color }}
                target="_blank"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>

          <nav aria-label="Primary navigation" className="konnect-header__nav">
            {navItems.map((item, index) => (
              <HeaderNavItem
                className={
                  item.kind !== 'dropdown' && index === navItems.length - 1
                    ? 'konnect-header__cta'
                    : undefined
                }
                item={item}
                key={index}
              />
            ))}
            <Link className="konnect-header__book-btn" href="/book-a-package">
              Book a Package
            </Link>
          </nav>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="konnect-header__menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>

        <div aria-hidden="true" className="konnect-header__marquee">
          <div className="konnect-header__marquee-track">
            {[0, 1].map((copy) => (
              <React.Fragment key={copy}>
                {marqueeItems.map(({ icon: Icon, text, href }, index) => (
                  <span className="konnect-header__marquee-item" key={`${copy}-${index}`}>
                    {Icon ? (
                      <Icon aria-hidden="true" />
                    ) : (
                      <span className="konnect-header__marquee-dot" />
                    )}
                    {href ? (
                      <a className="hover:underline" href={href}>
                        {text}
                      </a>
                    ) : (
                      text
                    )}
                  </span>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        {menuOpen ? (
          <div className="konnect-header__mobile-panel">
            <nav aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <HeaderNavItem item={item} key={index} mobile />
              ))}
              <Link
                className="konnect-header__book-btn konnect-header__book-btn--mobile"
                href="/book-a-package"
              >
                Book a Package
              </Link>
            </nav>
            <div
              aria-label="Social links"
              className="konnect-header__social konnect-header__social--mobile"
            >
              {socialLinks.map(({ color, href, icon: Icon, label }) => (
                <a
                  aria-label={label}
                  href={href}
                  key={label}
                  rel="noreferrer"
                  style={{ color }}
                  target="_blank"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
            <span>Data networks, built for what comes next.</span>
          </div>
        ) : null}
      </header>
    )
  }

  return (
    <header className="container sticky top-0 z-20" {...(theme ? { 'data-theme': theme } : {})}>
      <div className="py-8 flex justify-between">
        <Link href="/">
          <Logo loading="eager" priority="high" className="invert dark:invert-0" />
        </Link>
        <HeaderNav data={data} />
      </div>
    </header>
  )
}
