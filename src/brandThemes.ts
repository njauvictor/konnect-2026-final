import type { ThemeHeroImage } from '@/BrandTheme/types'

export type BrandTheme = 'konnect' | 'payload'

type BrandThemeDefinition = {
  description: string
  heroImage: null | ThemeHeroImage
  label: string
  previewImage: string
  value: BrandTheme
}

export const brandThemes: readonly BrandThemeDefinition[] = [
  {
    description: 'A clean, neutral foundation that keeps the focus on your content.',
    heroImage: null,
    label: 'Payload',
    previewImage: '/theme-previews/payload-home.jpg',
    value: 'payload',
  },
  {
    description:
      'The Konnect Data Networks brand — deep navy, signal cyan, and lime accents.',
    heroImage: {
      alt: 'Konnect hero',
      url: '/theme-heroes/konnect-hero.jpg',
    },
    label: 'Konnect',
    previewImage: '/theme-previews/konnect-home.jpg',
    value: 'konnect',
  },
] as const

export const brandThemeOptions = brandThemes.map(({ label, value }) => ({ label, value }))

export const defaultBrandTheme: BrandTheme = 'konnect'

export function isBrandTheme(value: unknown): value is BrandTheme {
  return value === 'konnect' || value === 'payload'
}
