import type { Payload, PayloadRequest } from 'payload'

import { CONTACT } from '@/utilities/contact'

const customLink = (label: string, url: string, newTab = false) => ({
  link: {
    type: 'custom' as const,
    label,
    newTab,
    url,
  },
})

export const seedFooter = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('— Seeding footer...')

  await payload.updateGlobal({
    slug: 'footer',
    overrideAccess: true,
    data: {
      description:
        'Konnect Data Networks — Nakuru’s trusted fibre and wireless internet service provider. Fast, reliable connectivity for homes, businesses, schools, and institutions.',
      contactEmail: CONTACT.email,
      contactPhone: CONTACT.phoneDisplay,
      address: CONTACT.address,
      socialLinks: [
        {
          label: 'Facebook',
          url: 'https://www.facebook.com/konnectfaiba/',
          icon: 'facebook',
        },
        {
          label: 'Instagram',
          url: 'https://www.instagram.com/konnectfaiba/',
          icon: 'instagram',
        },
        {
          label: 'YouTube',
          url: 'https://www.youtube.com/@konnectfaiba',
          icon: 'youtube',
        },
        {
          label: 'LinkedIn',
          url: 'https://www.linkedin.com/company/konnect-data-networks',
          icon: 'linkedin',
        },
        {
          label: 'WhatsApp',
          url: CONTACT.whatsappBase,
          icon: 'whatsapp',
        },
        {
          label: 'Email',
          url: `mailto:${CONTACT.email}`,
          icon: 'email',
        },
      ],
      navGroups: [
        {
          title: 'Company',
          links: [
            customLink('Home', '/'),
            customLink('About Us', '/about'),
            customLink('Our Services', '/services'),
            customLink('Blog & Guides', '/posts'),
          ],
        },
        {
          title: 'Packages',
        links: [
            customLink('View Packages', '/packages'),
            customLink('Book a Package', '/book-a-package'),
            customLink('Business Fibre', '/packages'),
            customLink('Home Internet', '/packages'),
          ],
        },
        {
          title: 'Get in Touch',
          links: [
            customLink('Contact Us', `mailto:${CONTACT.email}`),
            customLink('Call Us', `tel:${CONTACT.phoneTel}`),
            customLink('WhatsApp', CONTACT.whatsappBase, true),
            customLink('Book a Package', '/book-a-package'),
          ],
        },
        {
          title: 'Legal',
          links: [
            customLink('Privacy Policy', '/privacy-policy'),
            customLink('Terms & Conditions', '/terms-and-conditions'),
            customLink('Fair Usage Policy', '/fair-usage-policy'),
          ],
        },
      ],
      legalItems: [
        customLink('Privacy Policy', '/privacy-policy'),
        customLink('Terms & Conditions', '/terms-and-conditions'),
        customLink('Fair Usage Policy', '/fair-usage-policy'),
      ],
      navItems: [],
    },
    context: { disableRevalidate: true },
  })

  payload.logger.info('Seeded footer.')
}
