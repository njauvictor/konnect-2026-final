import type { Payload, PayloadRequest } from 'payload'

import { CONTACT } from '@/utilities/contact'

export const seedOrganization = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('— Seeding organization settings...')

  await payload.updateGlobal({
    slug: 'organization',
    data: {
      name: 'Konnect Data Networks',
      tagline: 'Keeping Nakuru Connected',
      description:
        'Konnect Data Networks is Nakuru’s trusted fibre and wireless internet service provider, keeping homes, businesses, schools, and institutions connected with fast, reliable internet.',
      email: CONTACT.email,
      phone: CONTACT.phoneDisplay,
      whatsapp: CONTACT.whatsappIntl,
      website: 'https://www.konnected.co.ke',
      address: CONTACT.address,
      workingHours: 'Mon–Sat, 8:00 AM – 6:00 PM',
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
      ],
      mission:
        'To keep Nakuru connected with fast, reliable, and affordable internet — empowering homes, businesses, and institutions to thrive in the digital age.',
      vision:
        'A fully connected Nakuru County where every home and business enjoys seamless, high-speed internet as a foundation for growth and opportunity.',
      values: [
        {
          title: 'Trust & Reliability',
          description:
            'We deliver dependable internet backed by honest service and consistent performance.',
        },
        {
          title: 'Customer First',
          description:
            'Our clients are at the heart of everything we do — your satisfaction drives us.',
        },
        {
          title: 'Excellence',
          description:
            'We’re committed to providing top-tier internet services with unmatched support.',
        },
        {
          title: 'Innovation',
          description:
            'We adopt the latest technology to ensure faster, smarter, and more secure connectivity.',
        },
        {
          title: 'Expanding Coverage',
          description:
            'We’re growing our network to connect homes and businesses across Nakuru and beyond.',
        },
        {
          title: 'Ethical Responsibility',
          description:
            'We prioritize customer data privacy and uphold the highest standards in internet security.',
        },
      ],
    },
    context: { disableRevalidate: true },
  })

  payload.logger.info('Seeded organization settings.')
}
