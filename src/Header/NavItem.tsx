'use client'
import { ChevronDownIcon } from 'lucide-react'
import React, { useEffect, useRef } from 'react'

import type { Header } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'

type NavItemData = NonNullable<Header['navItems']>[number]

type Props = {
  appearance?: 'inline' | 'link'
  className?: string
  item: NavItemData
  mobile?: boolean
}

export const HeaderNavItem: React.FC<Props> = ({
  appearance = 'inline',
  className,
  item,
  mobile = false,
}) => {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const dropdownItems = item.dropdownItems || []

  useEffect(() => {
    const close = () => {
      const el = detailsRef.current
      if (el?.open) el.open = false
    }
    const onPointerDown = (event: PointerEvent) => {
      const el = detailsRef.current
      if (el?.open && event.target instanceof Node && !el.contains(event.target)) close()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  if (item.kind === 'dropdown' && item.dropdownLabel && dropdownItems.length > 0) {
    return (
      <details className={cn('header-dropdown', mobile && 'header-dropdown--mobile')} ref={detailsRef}>
        <summary>
          {item.dropdownLabel}
          <ChevronDownIcon aria-hidden="true" className="header-dropdown__icon" />
        </summary>
        <div className="header-dropdown__menu">
          {dropdownItems.map(({ link }, index) => (
            <CMSLink appearance={appearance} key={index} {...link} />
          ))}
        </div>
      </details>
    )
  }

  return <CMSLink appearance={appearance} className={className} {...item.link} />
}
