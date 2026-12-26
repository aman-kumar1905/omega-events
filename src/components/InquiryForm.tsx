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
import {
  LEAD_ENDPOINT,
  postCoreEngineLead,
} from '@/lib/coreEngineApi'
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
  company_website: z.string().max(0).optional(),
})

type InquiryFormValues = z.infer<typeof inquirySchema>
type SubmissionState = 'idle' | 'submitting' | 'success' | 'error'

interface InquiryFormProps {
  prefill?: EstimatorPrefillPayload | null
  title?: string
  description?: string
}

const COOLDOWN_MS = 3500

export function InquiryForm({
  prefill,
  title = 'Check Date Availability & Request a Quote',
  description = 'Share five quick details below. Our senior producer responds directly with date availability and next steps.',
}: InquiryFormProps) {
  const [status, setStatus] = useState<SubmissionState>('idle')
  const [cooldownUntil, setCooldownUntil] = useState<number>(0)
  const [fallbackUrlOverride, setFallbackUrlOverride] = useState<string | null>(null)
  const [lastSubmittedSummary, setLastSubmittedSummary] = useState<{
    name: string
    eventType: string
    phone: string
    eventDate: string
    budgetRange: string
    city?: string
    guestCount?: string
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
    if (prefill.eventDate) setValue('event_date', prefill.eventDate)
    if (prefill.budgetRange) setValue('budget_range', prefill.budgetRange)
  }, [prefill, setValue])

  const buildFallbackWhatsApp = (data: {
    name: string
    phone: string
    eventType: string
    eventDate?: string
    budgetRange?: string
    city?: string
    guestCount?: string
  }) => {
    const lines = [
      'Hi Omega Events team, I submitted an event inquiry:',
      `• Name: ${data.name}`,
      `• Phone: ${data.phone}`,
      `• Event Type: ${data.eventType}`,
      data.city ? `• City: ${data.city}` : '',
      data.guestCount ? `• Guests: ${data.guestCount}` : '',
      `• Date / Month: ${data.eventDate || 'Not finalized'}`,
      `• Budget Range: ${data.budgetRange || 'Not decided yet'}`,
    ].filter(Boolean)
    return buildWhatsAppUrl(BRAND.whatsappDigits, lines.join('\n'))
  }

  const onSubmit = async (values: InquiryFormValues) => {
    const now = Date.now()
    if (now < cooldownUntil) return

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
      city: prefill?.city,
      guestCount: prefill?.guestCount,
    }

    const requirementParts = [
      `Event Type: ${values.event_type}`,
      prefill?.city ? `City: ${prefill.city}` : 'City: Asansol / Durgapur / Kolkata (Confirm)',
      prefill?.guestCount ? `Guests: ${prefill.guestCount}` : '',
      prefill?.estimateRange ? `Estimator Range: ${prefill.estimateRange}` : '',
      values.event_date ? `Timeline: ${values.event_date}` : '',
      values.budget_range ? `Budget: ${values.budget_range}` : '',
      'Source: Website 5-field Inquiry Form',
    ].filter(Boolean)

    setLastSubmittedSummary(summary)
    setFallbackUrlOverride(null)
    setStatus('submitting')
    setCooldownUntil(now + COOLDOWN_MS)

    // When neither VITE_API_BASE_URL nor VITE_LEAD_ENDPOINT is configured, show clean WhatsApp fallback immediately
    if (!LEAD_ENDPOINT) {
      setStatus('error')
      return
    }

    try {
      const response = await postCoreEngineLead({
        name: values.full_name,
        phone: normalizedPhone,
        budget: values.budget_range || null,
        timeline: values.event_date || null,
        requirement_summary: requirementParts.join(' | '),
      })

      if (response.whatsapp_fallback_url) {
        setFallbackUrlOverride(response.whatsapp_fallback_url)
      }

      if (response.status === 'accepted' || response.deduplicated === true || response.status !== 'error') {
        setStatus('success')
        reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const isSubmitting = status === 'submitting'

  if (status === 'success' && lastSubmittedSummary) {
    const waUrl = fallbackUrlOverride || buildFallbackWhatsApp(lastSubmittedSummary)
    return (
      <div className="rounded-sm border border-[rgba(184,142,40,0.42)] bg-[#FFFFFF] p-7 text-left text-[#1A1714] shadow-[0_18px_50px_rgba(22,21,28,0.12)] sm:p-9">
        <div className="flex items-center gap-3 text-[#9D761B]">
          <CheckCircle2 className="size-7 shrink-0" />
          <h3 className="font-display text-3xl font-semibold text-[#1A1714]">
            Inquiry Received
          </h3>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#5C554B]">
          Thank you, <span className="font-semibold text-[#1A1714]">{lastSubmittedSummary.name}</span>. Our production desk in Asansol has your brief for{' '}
          <span className="font-semibold text-[#1A1714]">{lastSubmittedSummary.eventType}</span> and will reach out on{' '}
          <span className="font-semibold text-[#1A1714]">{lastSubmittedSummary.phone}</span>.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="default" variant="dark">
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle data-icon="inline-start" />
              Continue on WhatsApp
            </a>
          </Button>
          <Button
            type="button"
            variant="outlineLight"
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
      className="rounded-sm border border-[rgba(184,142,40,0.34)] bg-[#FFFFFF] p-6 text-[#1A1714] shadow-[0_20px_56px_rgba(22,21,28,0.14)] sm:p-8"
    >
      <div className="mb-6">
        <h3 className="font-display text-2xl font-semibold text-[#1A1714] sm:text-3xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5C554B]">
          {description}
        </p>
      </div>

      {/* Honeypot spam trap */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-0 w-0 opacity-0"
        {...register('company_website')}
      />

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="inquiry-full-name"
            className="text-xs font-semibold tracking-wide text-[#1A1714]"
          >
            Full Name <span className="text-[#9D761B]">*</span>
          </label>
          <input
            id="inquiry-full-name"
            type="text"
            autoComplete="name"
            placeholder="Your Name"
            aria-invalid={Boolean(errors.full_name)}
            aria-describedby={errors.full_name ? 'err-full-name' : undefined}
            className="h-11 w-full rounded-sm border border-[rgba(26,23,20,0.18)] bg-[#FAF7F2] px-3.5 text-sm text-[#1A1714] placeholder:text-[#867E72] transition-colors focus:border-[#B88E28] focus:bg-[#FFFFFF] focus:outline-none aria-[invalid=true]:border-[#c43c38]"
            {...register('full_name')}
          />
          {errors.full_name ? (
            <p id="err-full-name" className="text-xs font-medium text-[#b5322e]">
              {errors.full_name.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="inquiry-phone"
            className="text-xs font-semibold tracking-wide text-[#1A1714]"
          >
            WhatsApp / Mobile Number <span className="text-[#9D761B]">*</span>
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="10-digit WhatsApp / Mobile Number"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            className="h-11 w-full rounded-sm border border-[rgba(26,23,20,0.18)] bg-[#FAF7F2] px-3.5 text-sm text-[#1A1714] placeholder:text-[#867E72] transition-colors focus:border-[#B88E28] focus:bg-[#FFFFFF] focus:outline-none aria-[invalid=true]:border-[#c43c38]"
            {...register('phone')}
          />
          {errors.phone ? (
            <p id="err-phone" className="text-xs font-medium text-[#b5322e]">
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="inquiry-event-type"
            className="text-xs font-semibold tracking-wide text-[#1A1714]"
          >
            Event Type <span className="text-[#9D761B]">*</span>
          </label>
          <select
            id="inquiry-event-type"
            aria-invalid={Boolean(errors.event_type)}
            aria-describedby={errors.event_type ? 'err-event-type' : undefined}
            className="h-11 w-full rounded-sm border border-[rgba(26,23,20,0.18)] bg-[#FAF7F2] px-3.5 text-sm text-[#1A1714] transition-colors focus:border-[#B88E28] focus:bg-[#FFFFFF] focus:outline-none aria-[invalid=true]:border-[#c43c38]"
            {...register('event_type')}
          >
            <option value="">Select event type...</option>
            {INQUIRY_EVENT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.event_type ? (
            <p id="err-event-type" className="text-xs font-medium text-[#b5322e]">
              {errors.event_type.message}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="inquiry-event-date"
              className="text-xs font-semibold tracking-wide text-[#1A1714]"
            >
              Event Date / Month <span className="font-normal text-[#5C554B]">(Optional)</span>
            </label>
            <input
              id="inquiry-event-date"
              type="text"
              placeholder="Tentative Date or Month"
              className="h-11 w-full rounded-sm border border-[rgba(26,23,20,0.18)] bg-[#FAF7F2] px-3.5 text-sm text-[#1A1714] placeholder:text-[#867E72] transition-colors focus:border-[#B88E28] focus:bg-[#FFFFFF] focus:outline-none"
              {...register('event_date')}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="inquiry-budget"
              className="text-xs font-semibold tracking-wide text-[#1A1714]"
            >
              Budget Range <span className="font-normal text-[#5C554B]">(Optional)</span>
            </label>
            <select
              id="inquiry-budget"
              className="h-11 w-full rounded-sm border border-[rgba(26,23,20,0.18)] bg-[#FAF7F2] px-3.5 text-sm text-[#1A1714] transition-colors focus:border-[#B88E28] focus:bg-[#FFFFFF] focus:outline-none"
              {...register('budget_range')}
            >
              <option value="">Select range...</option>
              {INQUIRY_BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {status === 'error' && lastSubmittedSummary ? (
        <div
          role="alert"
          className="mt-5 flex flex-col gap-3 rounded-sm border border-[rgba(184,142,40,0.45)] bg-[#F2ECE1] p-4"
        >
          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#1A1714]">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#9D761B]" />
            <span>
              {LEAD_ENDPOINT
                ? 'Online submission is temporarily unavailable. Send your details directly to our planners on WhatsApp so we can hold your inquiry right away.'
                : 'Send your completed brief directly to our planners on WhatsApp to confirm availability right away.'}
            </span>
          </div>
          <Button asChild size="default" variant="dark" className="w-full sm:w-auto">
            <a
              href={fallbackUrlOverride || buildFallbackWhatsApp(lastSubmittedSummary)}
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
          variant="dark"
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

        <p className="text-center text-xs text-[#5C554B]">
          We respect your privacy. No spam — direct call or WhatsApp from our senior producer.
        </p>
      </div>
    </form>
  )
}
