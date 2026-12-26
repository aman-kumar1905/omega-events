import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react'
import {
  BRAND,
  INQUIRY_BUDGET_OPTIONS,
  INQUIRY_EVENT_OPTIONS,
} from '@/data/omegaContent'
import type { EstimatorPrefillPayload } from '@/components/EventEstimator'
import { Button } from '@/components/ui/button'
import { buildWhatsAppUrl, isValidIndianMobile, normalizeIndianPhone } from '@/lib/utils'

const inquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be under 100 characters.'),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => isValidIndianMobile(value),
      'Enter a valid 10-digit Indian mobile number (e.g. 96417 83404).',
    ),
  event_type: z
    .string()
    .trim()
    .min(1, 'Please select an event type.'),
  event_date: z.string().trim().max(60).optional(),
  budget_range: z.string().trim().max(60).optional(),
  // Hidden honeypot anti-spam field
  company_website: z.string().max(0).optional(),
})

type InquiryFormValues = z.infer<typeof inquirySchema>

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error'

interface InquiryFormProps {
  prefill?: EstimatorPrefillPayload | null
  title?: string
  description?: string
}

const LEAD_ENDPOINT =
  (import.meta.env.VITE_LEAD_ENDPOINT as string | undefined) || '/submit-lead'

const COOLDOWN_MS = 3500

export function InquiryForm({
  prefill,
  title = 'Check Date Availability & Request a Quote',
  description = 'Share five quick details below. Our senior producer responds directly with date availability and next steps.',
}: InquiryFormProps) {
  const [status, setStatus] = useState<SubmissionState>('idle')
  const [cooldownUntil, setCooldownUntil] = useState<number>(0)
  const [lastSubmittedSummary, setLastSubmittedSummary] = useState<{
    name: string
    eventType: string
    phone: string
    eventDate: string
    budgetRange: string
  } | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      full_name: '',
      phone: '',
      event_type: '',
      event_date: '',
      budget_range: '',
      company_website: '',
    },
  })

  useEffect(() => {
    if (!prefill) return
    setValue('event_type', prefill.eventTypeLabel, { shouldValidate: true })
    if (prefill.eventDate) {
      setValue('event_date', prefill.eventDate)
    }
    if (prefill.budgetRange) {
      setValue('budget_range', prefill.budgetRange)
    }
  }, [prefill, setValue])

  const buildFallbackWhatsApp = (data: {
    name: string
    phone: string
    eventType: string
    eventDate?: string
    budgetRange?: string
  }) => {
    const lines = [
      'Hi Omega Events team, I submitted an event inquiry:',
      `• Name: ${data.name}`,
      `• Phone: ${data.phone}`,
      `• Event Type: ${data.eventType}`,
      `• Date / Month: ${data.eventDate || 'Not finalized'}`,
      `• Budget Range: ${data.budgetRange || 'Not decided yet'}`,
    ]
    return buildWhatsAppUrl(BRAND.whatsappDigits, lines.join('\n'))
  }

  const onSubmit = async (values: InquiryFormValues) => {
    const now = Date.now()
    if (now < cooldownUntil) return

    // Honeypot triggered: silently simulate success without sending network traffic
    if (values.company_website && values.company_website.length > 0) {
      setStatus('success')
      return
    }

    const normalizedPhone = normalizeIndianPhone(values.phone)
    const summary = {
      name: values.full_name,
      phone: `+91 ${normalizedPhone}`,
      eventType: values.event_type,
      eventDate: values.event_date || '',
      budgetRange: values.budget_range || '',
    }

    setLastSubmittedSummary(summary)
    setStatus('submitting')
    setCooldownUntil(now + COOLDOWN_MS)

    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 5000)

    try {
      const response = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          client_id: 'omega_events',
          full_name: values.full_name,
          phone: normalizedPhone,
          event_type: values.event_type,
          event_date: values.event_date || null,
          budget_range: values.budget_range || null,
        }),
      })

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`)
      }

      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    } finally {
      window.clearTimeout(timeoutId)
    }
  }

  const isSubmitting = status === 'submitting'

  if (status === 'success' && lastSubmittedSummary) {
    const waUrl = buildFallbackWhatsApp(lastSubmittedSummary)
    return (
      <div className="rounded-sm border border-[#D4AF37]/40 bg-[#141419] p-7 text-left sm:p-9">
        <div className="flex items-center gap-3 text-[#D4AF37]">
          <CheckCircle2 className="size-7 shrink-0" />
          <h3 className="font-display text-3xl font-semibold text-[#F7F3EB]">
            Inquiry Received
          </h3>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#B3AEA4]">
          Thank you, <span className="font-medium text-[#F7F3EB]">{lastSubmittedSummary.name}</span>. Our production desk in Asansol has your brief for{' '}
          <span className="font-medium text-[#F7F3EB]">{lastSubmittedSummary.eventType}</span> and will reach out on{' '}
          <span className="font-medium text-[#F7F3EB]">{lastSubmittedSummary.phone}</span>.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="default">
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle data-icon="inline-start" />
              Continue on WhatsApp
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={() => setStatus('idle')}
          >
            Send another inquiry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-sm border border-[rgba(212,175,55,0.26)] bg-[#141419] p-6 sm:p-8"
    >
      <div className="mb-6">
        <h3 className="font-display text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#B3AEA4]">
          {description}
        </p>
      </div>

      {/* Honeypot spam trap — hidden from real users & keyboard navigation */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-0 w-0 opacity-0"
        {...register('company_website')}
      />

      <div className="flex flex-col gap-4">
        {/* Field 1: full_name (Required) */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="inquiry-full-name"
            className="text-xs font-medium tracking-wide text-[#F7F3EB]"
          >
            Full Name <span className="text-[#D4AF37]">*</span>
          </label>
          <input
            id="inquiry-full-name"
            type="text"
            autoComplete="name"
            placeholder="Your Name"
            aria-invalid={Boolean(errors.full_name)}
            aria-describedby={errors.full_name ? 'err-full-name' : undefined}
            className="h-11 w-full rounded-sm border border-[rgba(247,243,235,0.16)] bg-[#0B0B0E] px-3.5 text-sm text-[#F7F3EB] placeholder:text-[#7E7A72] transition-colors focus:border-[#D4AF37] focus:outline-none aria-[invalid=true]:border-[#d9534f]"
            {...register('full_name')}
          />
          {errors.full_name ? (
            <p id="err-full-name" className="text-xs text-[#f0807d]">
              {errors.full_name.message}
            </p>
          ) : null}
        </div>

        {/* Field 2: phone (Required, Indian 10-digit mobile) */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="inquiry-phone"
            className="text-xs font-medium tracking-wide text-[#F7F3EB]"
          >
            WhatsApp / Mobile Number <span className="text-[#D4AF37]">*</span>
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="10-digit WhatsApp / Mobile Number"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            className="h-11 w-full rounded-sm border border-[rgba(247,243,235,0.16)] bg-[#0B0B0E] px-3.5 text-sm text-[#F7F3EB] placeholder:text-[#7E7A72] transition-colors focus:border-[#D4AF37] focus:outline-none aria-[invalid=true]:border-[#d9534f]"
            {...register('phone')}
          />
          {errors.phone ? (
            <p id="err-phone" className="text-xs text-[#f0807d]">
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        {/* Field 3: event_type (Required) */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="inquiry-event-type"
            className="text-xs font-medium tracking-wide text-[#F7F3EB]"
          >
            Event Type <span className="text-[#D4AF37]">*</span>
          </label>
          <select
            id="inquiry-event-type"
            aria-invalid={Boolean(errors.event_type)}
            aria-describedby={errors.event_type ? 'err-event-type' : undefined}
            className="h-11 w-full rounded-sm border border-[rgba(247,243,235,0.16)] bg-[#0B0B0E] px-3.5 text-sm text-[#F7F3EB] transition-colors focus:border-[#D4AF37] focus:outline-none aria-[invalid=true]:border-[#d9534f]"
            {...register('event_type')}
          >
            <option value="" className="bg-[#0B0B0E] text-[#B3AEA4]">
              Select event type...
            </option>
            {INQUIRY_EVENT_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#0B0B0E] text-[#F7F3EB]">
                {opt}
              </option>
            ))}
          </select>
          {errors.event_type ? (
            <p id="err-event-type" className="text-xs text-[#f0807d]">
              {errors.event_type.message}
            </p>
          ) : null}
        </div>

        {/* Fields 4 & 5: Optional row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="inquiry-event-date"
              className="text-xs font-medium tracking-wide text-[#F7F3EB]"
            >
              Event Date / Month <span className="text-[#B3AEA4]">(Optional)</span>
            </label>
            <input
              id="inquiry-event-date"
              type="text"
              placeholder="Tentative Date or Month"
              className="h-11 w-full rounded-sm border border-[rgba(247,243,235,0.16)] bg-[#0B0B0E] px-3.5 text-sm text-[#F7F3EB] placeholder:text-[#7E7A72] transition-colors focus:border-[#D4AF37] focus:outline-none"
              {...register('event_date')}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="inquiry-budget"
              className="text-xs font-medium tracking-wide text-[#F7F3EB]"
            >
              Budget Range <span className="text-[#B3AEA4]">(Optional)</span>
            </label>
            <select
              id="inquiry-budget"
              className="h-11 w-full rounded-sm border border-[rgba(247,243,235,0.16)] bg-[#0B0B0E] px-3.5 text-sm text-[#F7F3EB] transition-colors focus:border-[#D4AF37] focus:outline-none"
              {...register('budget_range')}
            >
              <option value="" className="bg-[#0B0B0E] text-[#B3AEA4]">
                Select range...
              </option>
              {INQUIRY_BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#0B0B0E] text-[#F7F3EB]">
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Graceful Fallback when online endpoint is unreachable or offline */}
      {status === 'error' && lastSubmittedSummary ? (
        <div
          role="alert"
          className="mt-5 flex flex-col gap-3 rounded-sm border border-[rgba(212,175,55,0.4)] bg-[#1C1C24] p-4"
        >
          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F7F3EB]">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#D4AF37]" />
            <span>
              Online submission is temporarily unavailable. Send your details directly to our planners on WhatsApp so we can hold your inquiry right away.
            </span>
          </div>
          <Button asChild size="default" className="w-full sm:w-auto">
            <a
              href={buildFallbackWhatsApp(lastSubmittedSummary)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle data-icon="inline-start" />
              Continue on WhatsApp
            </a>
          </Button>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" data-icon="inline-start" />
              Checking Availability...
            </>
          ) : (
            <>
              <Send data-icon="inline-start" />
              Request Availability &amp; Quote
            </>
          )}
        </Button>

        <p className="text-center text-xs text-[#B3AEA4]">
          We respect your privacy. No spam — direct call or WhatsApp from our senior producer.
        </p>
      </div>
    </form>
  )
}
