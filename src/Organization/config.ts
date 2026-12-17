import type { GlobalConfig } from 'payload'

import { revalidateOrganization } from './hooks/revalidateOrganization'

const socialIconOptions = [
  { label: 'Facebook', value: 'facebook' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'WhatsApp', value: 'whatsapp' },
  { label: 'Email', value: 'email' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'X (Twitter)', value: 'x' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'GitHub', value: 'github' },
]

export const Organization: GlobalConfig = {
  slug: 'organization',
  label: 'Organization Settings',
  admin: {
    description: 'Company identity, contact details, socials, and legal documents.',
    group: 'Settings',
  },
  access: {
    read: () => true,
    update: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Company',
          fields: [
            {
              name: 'name',
              type: 'text',
              admin: { description: 'Public company name, e.g. "Konnect Data Networks".' },
              label: 'Company Name',
              required: true,
            },
            {
              name: 'legalName',
              type: 'text',
              admin: { description: 'Registered legal entity name, if different.' },
              label: 'Legal Name',
            },
            {
              name: 'tagline',
              type: 'text',
              admin: { description: 'Short slogan shown near the brand name.' },
              label: 'Tagline',
              maxLength: 120,
            },
            {
              name: 'description',
              type: 'textarea',
              admin: { description: 'Short company description used across the site.' },
              label: 'Description',
              maxLength: 500,
            },
            {
              name: 'logo',
              type: 'upload',
              admin: { description: 'Primary logo. Falls back to the wordmark when empty.' },
              label: 'Logo',
              relationTo: 'media',
            },
            {
              name: 'mission',
              type: 'textarea',
              admin: { description: 'Company mission statement.' },
              label: 'Mission',
              maxLength: 500,
            },
            {
              name: 'vision',
              type: 'textarea',
              admin: { description: 'Company vision statement.' },
              label: 'Vision',
              maxLength: 500,
            },
            {
              name: 'values',
              type: 'array',
              admin: { description: 'Core company values, each with a title and description.' },
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'Title',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                  label: 'Description',
                  maxLength: 300,
                },
              ],
              label: 'Values',
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'email',
              type: 'email',
              label: 'Email',
            },
            {
              name: 'phone',
              type: 'text',
              label: 'Phone',
            },
            {
              name: 'whatsapp',
              type: 'text',
              admin: {
                description: 'WhatsApp number in international format, e.g. 254730988111.',
              },
              label: 'WhatsApp',
            },
            {
              name: 'website',
              type: 'text',
              admin: { description: 'Public website URL.' },
              label: 'Website',
            },
            {
              name: 'address',
              type: 'textarea',
              admin: { description: 'Physical address or office location.' },
              label: 'Address',
              maxLength: 300,
            },
            {
              name: 'workingHours',
              type: 'text',
              admin: { description: 'e.g. "Mon–Sat, 8:00 AM – 6:00 PM".' },
              label: 'Working Hours',
              maxLength: 120,
            },
          ],
        },
        {
          label: 'Social',
          fields: [
            {
              name: 'socialLinks',
              type: 'array',
              admin: { description: 'Official social media profiles.' },
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  label: 'Label',
                  required: true,
                },
                {
                  name: 'url',
                  type: 'text',
                  label: 'URL',
                  required: true,
                },
                {
                  name: 'icon',
                  type: 'select',
                  admin: { description: 'Icon shown for this profile.' },
                  label: 'Icon',
                  options: socialIconOptions,
                },
              ],
              label: 'Social Links',
            },
          ],
        },
        {
          label: 'Policies',
          fields: [
            {
              name: 'privacyPolicyDocument',
              type: 'upload',
              admin: {
                description: 'Attach the Privacy Policy PDF from the Documents collection.',
              },
              label: 'Privacy Policy',
              relationTo: 'documents',
            },
            {
              name: 'fairUsePolicyDocument',
              type: 'upload',
              admin: {
                description: 'Attach the Fair Use Policy PDF from the Documents collection.',
              },
              label: 'Fair Use Policy',
              relationTo: 'documents',
            },
            {
              name: 'termsAndConditionsDocument',
              type: 'upload',
              admin: {
                description: 'Attach the Terms & Conditions PDF from the Documents collection.',
              },
              label: 'Terms & Conditions',
              relationTo: 'documents',
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateOrganization],
  },
  versions: false,
}
