import type { Media, Gallery } from '@/payload-types'

export const categoryLabels: Record<string, string> = {
  installation: 'Installation',
  network: 'Network / Fibre',
  team: 'Team',
  events: 'Events',
  coverage: 'Coverage Map',
  other: 'Other',
}

export type GalleryItem = {
  id: number | string
  image: Media | number | string | null
  alt?: string | null
  title?: string | null
  caption?: string | null
  category?: Gallery['category'] | null
}
