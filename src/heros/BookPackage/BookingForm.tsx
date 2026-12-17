'use client'

import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'

import type { BookablePackage } from './types'

import { CONTACT, whatsappLink } from '@/utilities/contact'
import { getClientSideURL } from '@/utilities/getURL'

const CUSTOM_VALUE = '__custom__'

const formatPrice = (pkg: BookablePackage) => {
  const amount = Number(pkg.price).toLocaleString('en-KE')
  const currency = pkg.currency === 'KES' ? 'KSh' : (pkg.currency ?? 'KSh')
  const cycle = pkg.billingCycle === 'monthly' ? '/month' : ''
  return `${currency} ${amount}${cycle ? ` ${cycle}` : ''}`
}

export const BookingForm = ({
  formId,
  packages,
}: {
  formId?: number | string | null
  packages: BookablePackage[]
}) => {
  const searchParams = useSearchParams()
  const [form, setForm] = useState({
    email: '',
    fullName: '',
    message: '',
    package: '',
    phone: '',
  })
  const [status, setStatus] = useState<'error' | 'idle' | 'loading' | 'success'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const selectedPackage = useMemo(
    () => packages.find((pkg) => pkg.title === form.package) ?? null,
    [packages, form.package],
  )

  useEffect(() => {
    const packageSlug = searchParams.get('package')
    const name = searchParams.get('name')
    setForm((prev) => {
      const next = { ...prev }
      if (name && !next.fullName) next.fullName = name
      if (packageSlug) {
        const match = packages.find((pkg) => pkg.slug === packageSlug)
        next.package = match ? match.title : CUSTOM_VALUE
      }
      return next
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const setField = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const packageValue = form.package === CUSTOM_VALUE ? 'Custom / Not sure — advise me' : form.package

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!formId) {
      setStatus('error')
      setErrorMessage('Booking form is not configured yet. Please chat with us on WhatsApp.')
      return
    }
    setStatus('loading')
    setErrorMessage('')

    const submissionData = [
      { field: 'fullName', value: form.fullName },
      { field: 'phone', value: form.phone },
      { field: 'email', value: form.email },
      { field: 'package', value: packageValue },
      { field: 'message', value: form.message || ' ' },
    ]

    try {
      const res = await fetch(`${getClientSideURL()}/api/form-submissions`, {
        body: JSON.stringify({ form: formId, submissionData }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body?.errors?.[0]?.message || 'Something went wrong. Please try again.')
      }

      setStatus('success')
    } catch (error) {
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    }
  }

  const whatsappMessage = [
    `Hi Konnect, I'd like to book a package.`,
    `Package: ${packageValue || 'Not selected'}`,
    selectedPackage ? `Price: ${formatPrice(selectedPackage)}` : null,
    `Name: ${form.fullName}`,
    `Phone: ${form.phone}`,
    form.email ? `Email: ${form.email}` : null,
    form.message ? `Note: ${form.message}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  const inputClass =
    'w-full rounded-xl border border-[#193354]/15 bg-white px-4 py-3 text-sm text-[#16283f] placeholder:text-[#5b6b80]/50 transition-colors focus:border-[#4DC1DF] focus:ring-2 focus:ring-[#4DC1DF]/30 focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white'

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-[#9CCE1B]/40 bg-white p-8 text-center shadow-xl dark:bg-[#0d1f38]">
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-[#9CCE1B]/20">
          <CheckCircle2 aria-hidden="true" className="h-9 w-9 text-[#5c8f0e]" />
        </div>
        <h3 className="text-2xl font-extrabold text-[#193354] dark:text-white">Booking request received!</h3>
        <p className="mt-2 text-sm text-[#5b6b80] dark:text-white/60">
          Thank you{form.fullName ? `, ${form.fullName.split(' ')[0]}` : ''}! Our team will contact you shortly
          to confirm your package and schedule installation.
        </p>

        <div className="mt-6 rounded-xl bg-[#f5f8fb] p-5 text-left dark:bg-white/5">
          <p className="text-xs font-bold tracking-widest text-[#4DC1DF] uppercase">Your booking</p>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#5b6b80] dark:text-white/60">Package</dt>
              <dd className="font-semibold text-[#193354] dark:text-white">{packageValue || '—'}</dd>
            </div>
            {selectedPackage ? (
              <div className="flex justify-between gap-4">
                <dt className="text-[#5b6b80] dark:text-white/60">Price</dt>
                <dd className="font-semibold text-[#193354] dark:text-white">{formatPrice(selectedPackage)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-4">
              <dt className="text-[#5b6b80] dark:text-white/60">Phone</dt>
              <dd className="font-semibold text-[#193354] dark:text-white">{form.phone}</dd>
            </div>
          </dl>
        </div>

        <a
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:brightness-110"
          href={whatsappLink(whatsappMessage)}
          rel="noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          Confirm instantly on WhatsApp
        </a>
        <p className="mt-3 text-xs text-[#5b6b80] dark:text-white/50">
          Or call us on {CONTACT.phoneDisplay}
        </p>
      </div>
    )
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold tracking-wide text-[#193354] uppercase dark:text-white/80" htmlFor="bk-name">
            Full Name *
          </label>
          <input
            autoComplete="name"
            className={inputClass}
            id="bk-name"
            onChange={setField('fullName')}
            placeholder="Jane Wanjiku"
            required
            type="text"
            value={form.fullName}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold tracking-wide text-[#193354] uppercase dark:text-white/80" htmlFor="bk-phone">
            Phone / WhatsApp *
          </label>
          <input
            autoComplete="tel"
            className={inputClass}
            id="bk-phone"
            onChange={setField('phone')}
            placeholder="07XX XXX XXX"
            required
            type="tel"
            value={form.phone}
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold tracking-wide text-[#193354] uppercase dark:text-white/80" htmlFor="bk-email">
          Email Address *
        </label>
        <input
          autoComplete="email"
          className={inputClass}
          id="bk-email"
          onChange={setField('email')}
          placeholder="you@example.com"
          required
          type="email"
          value={form.email}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold tracking-wide text-[#193354] uppercase dark:text-white/80" htmlFor="bk-package">
          Package *
        </label>
        <select
          className={`${inputClass} appearance-none ${form.package ? '' : 'text-[#5b6b80]/60'}`}
          id="bk-package"
          onChange={setField('package')}
          required
          value={form.package}
        >
          <option disabled value="">
            Select a package
          </option>
          {packages.map((pkg) => (
            <option key={pkg.slug ?? pkg.title} value={pkg.title}>
              {pkg.title} — {formatPrice(pkg)}
            </option>
          ))}
          <option value={CUSTOM_VALUE}>Custom / Not sure — advise me</option>
        </select>
        {selectedPackage ? (
          <p className="mt-2 text-xs font-semibold text-[#0e8fb0]">
            {selectedPackage.speedDownload} Mbps • {formatPrice(selectedPackage)}
            {selectedPackage.segment === 'business' ? ' • Business grade' : ''}
          </p>
        ) : null}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold tracking-wide text-[#193354] uppercase dark:text-white/80" htmlFor="bk-message">
          Anything we should know? <span className="font-normal normal-case opacity-60">(optional)</span>
        </label>
        <textarea
          className={`${inputClass} min-h-24 resize-y`}
          id="bk-message"
          onChange={setField('message')}
          placeholder="Location, installation preferences, questions…"
          value={form.message}
        />
      </div>

      {status === 'error' ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          {errorMessage}
        </p>
      ) : null}

      <button
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4DC1DF] px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#35b4d6] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
        disabled={status === 'loading'}
        type="submit"
      >
        {status === 'loading' ? (
          <>
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send aria-hidden="true" className="h-4 w-4" />
            Request Booking
          </>
        )}
      </button>

      <p className="text-center text-xs text-[#5b6b80] dark:text-white/50">
        No payment required now — we confirm availability first.
      </p>
    </form>
  )
}
