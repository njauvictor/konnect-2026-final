'use client'

import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { useState } from 'react'

import { getClientSideURL } from '@/utilities/getURL'

export const SubscribeForm = ({ formId }: { formId?: number | string | null }) => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'error' | 'idle' | 'loading' | 'success'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!formId) {
      setStatus('error')
      setErrorMessage('Newsletter is not configured yet.')
      return
    }
    setStatus('loading')
    setErrorMessage('')

    try {
      const res = await fetch(`${getClientSideURL()}/api/form-submissions`, {
        body: JSON.stringify({
          form: formId,
          submissionData: [{ field: 'email', value: email }],
        }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body?.errors?.[0]?.message || 'Something went wrong. Please try again.')
      }

      setStatus('success')
      setEmail('')
    } catch (error) {
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong.')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-[#9CCE1B]/40 bg-[#9CCE1B]/10 px-5 py-4">
        <CheckCircle2 aria-hidden="true" className="h-6 w-6 shrink-0 text-[#9CCE1B]" />
        <p className="text-sm font-semibold text-white">You&apos;re subscribed — welcome aboard!</p>
      </div>
    )
  }

  return (
    <form className="w-full" onSubmit={onSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          aria-label="Email address"
          autoComplete="email"
          className="w-full flex-1 rounded-full border border-white/15 bg-white/10 px-5 py-3.5 text-sm text-white placeholder:text-white/40 backdrop-blur-sm transition-colors focus:border-[#4DC1DF] focus:bg-white/15 focus:outline-none"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          required
          type="email"
          value={email}
        />
        <button
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#4DC1DF] px-6 py-3.5 text-sm font-bold text-[#0d1f38] transition-all duration-200 hover:bg-[#35b4d6] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={status === 'loading'}
          type="submit"
        >
          {status === 'loading' ? (
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Subscribe
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
      {status === 'error' ? (
        <p className="mt-3 text-sm text-red-300">{errorMessage}</p>
      ) : (
        <p className="mt-3 text-xs text-white/40">No spam, unsubscribe anytime.</p>
      )}
    </form>
  )
}
