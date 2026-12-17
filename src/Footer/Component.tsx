import { Facebook, Github, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import type { Footer as FooterType } from '@/payload-types'
import type { BrandTheme } from '@/brandThemes'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'
import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CONTACT } from '@/utilities/contact'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { SubscribeForm } from './SubscribeForm'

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

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  email: Mail,
  facebook: Facebook,
  github: Github,
  instagram: Instagram,
  linkedin: Linkedin,
  whatsapp: WhatsAppIcon,
  x: Twitter,
  youtube: Youtube,
}

const socialIconColors: Record<string, string> = {
  email: '#EA4335',
  facebook: '#1877F2',
  github: '#f2f7fc',
  instagram: '#E4405F',
  linkedin: '#0A66C2',
  whatsapp: '#25D366',
  x: '#f2f7fc',
  youtube: '#FF0000',
}

const linkClass =
  'text-sm text-white/60 transition-colors duration-200 hover:text-[#4DC1DF]'

export async function Footer({ brandTheme }: { brandTheme: BrandTheme }) {
  const footerData = (await getCachedGlobal('footer', 1)()) as FooterType | null
  const navItems = footerData?.navItems || []
  const navGroups = footerData?.navGroups || []
  const legalItems = footerData?.legalItems || []
  const socialLinks = footerData?.socialLinks || []

  if (brandTheme === 'konnect') {
    const payload = await getPayload({ config: configPromise })
    const { docs: newsletterForms } = await payload.find({
      collection: 'forms',
      depth: 0,
      limit: 1,
      overrideAccess: false,
      where: { title: { equals: 'Newsletter' } },
    })
    const newsletterFormId = newsletterForms[0]?.id ?? null

    const email = footerData?.contactEmail || CONTACT.email
    const phone = footerData?.contactPhone || CONTACT.phoneDisplay
    const phoneTel = footerData?.contactPhone
      ? `tel:${footerData.contactPhone.replace(/\s/g, '')}`
      : CONTACT.phoneTel
    const address = footerData?.address || CONTACT.address
    const description =
      footerData?.description ||
      'Data networks and connectivity infrastructure, engineered for what comes next.'

    return (
      <footer className="konnect-footer site-footer mt-auto">
        <div className="mx-auto max-w-[1400px] px-4 md:px-6">
          {/* Newsletter */}
          <div className="grid items-center gap-8 border-b border-white/10 py-12 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
            <div>
              <span className="text-xs font-bold tracking-[0.22em] text-[#4DC1DF] uppercase">
                Newsletter
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                Stay in the loop
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/60">
                New packages, coverage expansions and exclusive offers — straight to your inbox. No
                spam, unsubscribe anytime.
              </p>
            </div>
            <SubscribeForm formId={newsletterFormId} />
          </div>

          {/* Link columns */}
          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] lg:gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Link className="inline-flex items-baseline gap-1" href="/">
                <span className="text-2xl font-extrabold tracking-tight text-white">Konnect</span>
                <span className="text-2xl font-extrabold text-[#9CCE1B]">.</span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">{description}</p>

              <ul className="mt-6 space-y-2.5 text-sm">
                <li>
                  <a className="flex items-center gap-2.5 text-white/60 transition-colors hover:text-[#4DC1DF]" href={`mailto:${email}`}>
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[#4DC1DF]" />
                    {email}
                  </a>
                </li>
                <li>
                  <a className="flex items-center gap-2.5 text-white/60 transition-colors hover:text-[#4DC1DF]" href={phoneTel}>
                    <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#4DC1DF]" />
                    {phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-white/60">
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[#4DC1DF]" />
                  {address}
                </li>
              </ul>

              {socialLinks.length > 0 ? (
                <div className="mt-6 flex gap-2.5">
                  {socialLinks.map((social, index) => {
                    const Icon = socialIconMap[social.icon || '']
                    if (!Icon || !social.url) return null
                    return (
                      <a
                        aria-label={social.label}
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-transparent"
                        href={social.url}
                        key={index}
                        rel="noreferrer"
                        style={{ color: socialIconColors[social.icon || ''] || '#f2f7fc' }}
                        target="_blank"
                      >
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </a>
                    )
                  })}
                </div>
              ) : null}
            </div>

            {/* Link columns */}
            {navGroups.length > 0 ? (
              navGroups.map((group, groupIndex) => (
                <nav aria-label={group.title} key={groupIndex}>
                  <h3 className="text-xs font-bold tracking-[0.18em] text-white/40 uppercase">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {(group.links || []).map(({ link: item }, linkIndex) => (
                      <li key={linkIndex}>
                        <CMSLink appearance="link" className={linkClass} {...item} />
                      </li>
                    ))}
                  </ul>
                </nav>
              ))
            ) : (
              <nav aria-label="Footer navigation">
                <h3 className="text-xs font-bold tracking-[0.18em] text-white/40 uppercase">Explore</h3>
                <ul className="mt-4 space-y-2.5">
                  {navItems.map(({ link: item }, index) => (
                    <li key={index}>
                      <CMSLink appearance="link" className={linkClass} {...item} />
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          {/* Giant wordmark */}
          <div
            aria-hidden="true"
            className="select-none overflow-hidden text-center text-[clamp(4rem,14vw,11rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-white/[0.06]"
          >
            Konnect
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 md:flex-row">
            <p className="text-center text-xs text-white/45 md:text-left">
              © {new Date().getFullYear()} Konnect Data Networks. All rights reserved.
            </p>
            {legalItems.length > 0 ? (
              <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                {legalItems.map(({ link: item }, index) => (
                  <CMSLink appearance="link" className="text-xs text-white/45 transition-colors hover:text-[#4DC1DF]" key={index} {...item} />
                ))}
              </nav>
            ) : null}
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="site-footer mt-auto border-t border-border bg-black dark:bg-card text-white">
      <div className="container py-8 gap-8 flex flex-col md:flex-row md:justify-between">
        <Link className="flex items-center" href="/">
          <Logo />
        </Link>

        <div className="flex flex-col-reverse items-start md:flex-row gap-4 md:items-center">
          <ThemeSelector />
          <nav className="flex flex-col md:flex-row gap-4">
            {navItems.map(({ link }, i) => {
              return <CMSLink className="text-white" key={i} {...link} />
            })}
          </nav>
        </div>
      </div>
    </footer>
  )
}
