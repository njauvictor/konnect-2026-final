import type { Metadata } from 'next'

import { BookPackageHero } from '@/heros/BookPackage'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  description:
    'Book a Konnect fibre package in minutes. Pick your speed, tell us where to connect, and our team handles installation.',
  title: 'Book a Package',
}

export default function BookAPackagePage() {
  return <BookPackageHero />
}
