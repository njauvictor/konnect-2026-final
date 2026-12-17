import type { Package } from '@/payload-types'

export type BookablePackage = Pick<
  Package,
  'billingCycle' | 'currency' | 'price' | 'segment' | 'slug' | 'speedDownload' | 'title'
>
