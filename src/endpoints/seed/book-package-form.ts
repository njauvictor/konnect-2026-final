import type { RequiredDataFromCollectionSlug } from 'payload'

const confirmationMessage = {
  root: {
    type: 'root' as const,
    children: [
      {
        type: 'heading' as const,
        children: [
          {
            type: 'text' as const,
            detail: 0,
            format: 0,
            mode: 'normal' as const,
            style: '',
            text: 'Booking request received!',
            version: 1,
          },
        ],
        direction: 'ltr' as const,
        format: '',
        indent: 0,
        tag: 'h2' as const,
        version: 1,
      },
      {
        type: 'paragraph' as const,
        children: [
          {
            type: 'text' as const,
            detail: 0,
            format: 0,
            mode: 'normal' as const,
            style: '',
            text: 'Thank you! Our team will contact you shortly to confirm your package and schedule installation.',
            version: 1,
          },
        ],
        direction: 'ltr' as const,
        format: '',
        indent: 0,
        textFormat: 0,
        textStyle: '',
        version: 1,
      },
    ],
    direction: 'ltr' as const,
    format: '',
    indent: 0,
    version: 1,
  },
}

const planOptions = [
  { label: 'Starter 18 Mbps — KSh 1,999/mo', value: 'Starter 18 Mbps' },
  { label: 'Starter 40 Mbps — KSh 2,799/mo', value: 'Starter 40 Mbps' },
  { label: 'Basic 60 Mbps — KSh 3,799/mo', value: 'Basic 60 Mbps' },
  { label: 'Basic 100 Mbps — KSh 4,999/mo', value: 'Basic 100 Mbps' },
  { label: 'Standard 200 Mbps — KSh 7,999/mo', value: 'Standard 200 Mbps' },
  { label: 'Business Fiber 50 Mbps — KSh 4,999/mo', value: 'Business Fiber 50 Mbps' },
  { label: 'Business Fiber 80 Mbps — KSh 6,999/mo', value: 'Business Fiber 80 Mbps' },
  { label: 'Business Fiber 150 Mbps — KSh 12,999/mo', value: 'Business Fiber 150 Mbps' },
  { label: 'Business Fiber 250 Mbps — KSh 20,999/mo', value: 'Business Fiber 250 Mbps' },
  { label: 'Custom / Not sure — advise me', value: 'custom' },
]

export const bookPackageForm: RequiredDataFromCollectionSlug<'forms'> = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  confirmationMessage: confirmationMessage as any,
  confirmationType: 'message',
  fields: [
    {
      name: 'fullName',
      blockName: 'fullName',
      blockType: 'text',
      label: 'Full Name',
      required: true,
      width: 100,
    },
    {
      name: 'phone',
      blockName: 'phone',
      blockType: 'text',
      label: 'Phone / WhatsApp',
      required: true,
      width: 100,
    },
    {
      name: 'email',
      blockName: 'email',
      blockType: 'email',
      label: 'Email Address',
      required: true,
      width: 100,
    },
    {
      name: 'package',
      blockName: 'package',
      blockType: 'select',
      label: 'Package',
      options: planOptions,
      required: true,
      width: 100,
    },
    {
      name: 'message',
      blockName: 'message',
      blockType: 'textarea',
      label: 'Anything we should know? (optional)',
      required: false,
      width: 100,
    },
  ],
  redirect: undefined,
  submitButtonLabel: 'Request Booking',
  title: 'Book a Package',
}
