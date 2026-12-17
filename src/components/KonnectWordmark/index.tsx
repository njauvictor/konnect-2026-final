import { cn } from '@/utilities/ui'
import Image from 'next/image'
import React from 'react'

export function KonnectWordmark({ className }: { className?: string }) {
  return (
    <span className={cn('konnect-wordmark inline-flex items-center', className)}>
      <Image alt="Konnect" className="h-14 w-auto " height={50} src="/logo.webp" width={200} />
    </span>
  )
}
