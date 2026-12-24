'use client'

import { Phone, X } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'

import { CONTACT } from '@/utilities/contact'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
)

const fabClass =
  'flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2'

const DEFAULT_PHONE_TEL = '+254709665810'

export const FloatingContact: React.FC = () => {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="fixed right-6 bottom-6 z-50 flex flex-col items-end gap-3" ref={rootRef}>
      {open ? (
        <div className="w-56 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 shadow-xl backdrop-blur">
          <p className="border-b border-white/10 px-4 py-3 text-xs font-semibold tracking-wide text-white/50 uppercase">
            Call us
          </p>
          <ul className="py-1">
            {CONTACT.phones.map(({ display, tel }) => (
              <li key={tel}>
                <a
                  className="flex items-center gap-3 px-4 py-3 text-sm text-white/85 transition-colors hover:bg-white/10"
                  href={`tel:${tel}`}
                  onClick={() => setOpen(false)}
                >
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#4DC1DF]" />
                  <span className="flex-1">{display}</span>
                  {tel === DEFAULT_PHONE_TEL ? (
                    <span className="rounded-full bg-[#25D366]/20 px-2 py-0.5 text-[10px] font-semibold text-[#25D366]">
                      Default
                    </span>
                  ) : null}
                </a>
              </li>
            ))}
            <li>
              <a
                className="flex items-center gap-3 px-4 py-3 text-sm text-white/85 transition-colors hover:bg-white/10"
                href={CONTACT.whatsappBase}
                onClick={() => setOpen(false)}
                rel="noopener noreferrer"
                target="_blank"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <span className="flex-1">WhatsApp {CONTACT.whatsappBase.display}</span>
              </a>
            </li>
          </ul>
        </div>
      ) : null}

      <div className="flex flex-col items-end gap-3">
        <a
          aria-label="Chat with us on WhatsApp"
          className={`${fabClass} bg-[#25D366] focus-visible:outline-[#25D366]`}
          href={CONTACT.whatsappBase}
          rel="noopener noreferrer"
          target="_blank"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
        <button
          aria-expanded={open}
          aria-label={open ? 'Close contact options' : 'Contact options'}
          className={`${fabClass} bg-[#4DC1DF] focus-visible:outline-[#4DC1DF]`}
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X className="h-6 w-6" /> : <Phone className="h-6 w-6" />}
        </button>
      </div>
    </div>
  )
}
