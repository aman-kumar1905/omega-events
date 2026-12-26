import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  MapPin,
  MessageCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { useConcierge } from '@/context/useConcierge'
import { LUXURY_EASE, LUXURY_SPRING } from '@/lib/motion'
import {
  BRAND,
  ESTIMATOR_CITIES,
  ESTIMATOR_EVENT_TYPES,
  ESTIMATOR_GUEST_BANDS,
  ESTIMATOR_TIERS,
  calculateEventEstimate,
  type EstimatorCity,
  type EstimatorEventType,
  type EstimatorGuestBand,
  type EstimatorTier,
} from '@/data/omegaContent'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

export interface EstimatorPrefillPayload {
  eventTypeLabel: string
  eventDate: string
  budgetRange: string
}

interface EventEstimatorProps {
  onRequestProposal?: (payload: EstimatorPrefillPayload) => void
  initialEventType?: EstimatorEventType
  compactHeader?: boolean
}

const STEPS = [
  { id: 1, title: 'Event Type', shortTitle: 'Type' },
  { id: 2, title: 'Guests', shortTitle: 'Guests' },
  { id: 3, title: 'Production Tier', shortTitle: 'Tier' },
  { id: 4, title: 'Date & City', shortTitle: 'Date' },
] as const

function mapLakhsToBudgetBucket(minLakhs: number): string {
  if (minLakhs < 3) return '₹1L – ₹3L'
  if (minLakhs < 7) return '₹3L – ₹7L'
  if (minLakhs < 15) return '₹7L – ₹15L'
  return '₹15L+'
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return 'Flexible / To be finalized'
  const parsed = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function EventEstimator({
  onRequestProposal,
  initialEventType = 'wedding',
  compactHeader = false,
}: EventEstimatorProps) {
  const shouldReduce = useReducedMotion()
  const { openWithEstimate } = useConcierge()
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [eventType, setEventType] = useState<EstimatorEventType>(initialEventType)
  const [guests, setGuests] = useState<EstimatorGuestBand>('150_400')
  const [tier, setTier] = useState<EstimatorTier>('grand')
  const [eventDate, setEventDate] = useState<string>('')
  const [city, setCity] = useState<EstimatorCity>('Asansol')

  const selectedType = useMemo(
    () => ESTIMATOR_EVENT_TYPES.find((item) => item.id === eventType) ?? ESTIMATOR_EVENT_TYPES[0],
    [eventType],
  )
  const selectedGuests = useMemo(
    () => ESTIMATOR_GUEST_BANDS.find((item) => item.id === guests) ?? ESTIMATOR_GUEST_BANDS[1],
    [guests],
  )
  const selectedTier = useMemo(
    () => ESTIMATOR_TIERS.find((item) => item.id === tier) ?? ESTIMATOR_TIERS[1],
    [tier],
  )

  const estimate = useMemo(
    () => calculateEventEstimate(eventType, guests, tier, city),
    [eventType, guests, tier, city],
  )

  const whatsappBreakdownUrl = useMemo(() => {
    const lines = [
      'Hi Omega Events team, I just completed your 60-Second Budget Estimator:',
      `• Event Type: ${selectedType.label}`,
      `• Expected Guests: ${selectedGuests.label}`,
      `• Production Tier: ${selectedTier.label}`,
      `• City / Venue Area: ${city}`,
      `• Tentative Date: ${formatReadableDate(eventDate)}`,
      `• Estimated Planning Range: ${estimate.displayRange}`,
      '',
      'Please share date availability and an itemized proposal.',
    ]
    return buildWhatsAppUrl(BRAND.whatsappDigits, lines.join('\n'))
  }, [selectedType.label, selectedGuests.label, selectedTier.label, city, eventDate, estimate.displayRange])

  const handleReset = () => {
    setStep(1)
    setEventType(initialEventType)
    setGuests('150_400')
    setTier('grand')
    setEventDate('')
    setCity('Asansol')
  }

  const handleRequestProposalClick = () => {
    const payload: EstimatorPrefillPayload = {
      eventTypeLabel: selectedType.inquiryOption,
      eventDate: eventDate || '',
      budgetRange: mapLakhsToBudgetBucket(estimate.minLakhs),
    }

    if (onRequestProposal) {
      onRequestProposal(payload)
    }

    const inquirySection = document.getElementById('inquiry')
    if (inquirySection) {
      inquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleDiscussWithConcierge = () => {
    const readableDate = formatReadableDate(eventDate)
    const promptText = `I just used the estimator: ${selectedType.label}, ${selectedGuests.label} guests, ${selectedTier.label} tier in ${city}${eventDate ? ` on ${readableDate}` : ''} (estimated ${estimate.displayRange}). Can we discuss exact options and availability?`
    openWithEstimate({
      eventType: selectedType.label,
      guestCount: selectedGuests.label,
      tier: selectedTier.label,
      city,
      eventDate: eventDate ? readableDate : '',
      estimateRange: estimate.displayRange,
      promptText,
    })
  }

  const minDateString = useMemo(() => {
    const today = new Date()
    const y = today.getFullYear()
    const m = String(today.getMonth() + 1).padStart(2, '0')
    const d = String(today.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }, [])

  return (
    <section
      id="estimator"
      className="border-t border-[rgba(212,175,55,0.16)] bg-[#141419] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className={cn('max-w-2xl', compactHeader ? 'mb-8' : 'mb-12')}>
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
            60-SECOND PLANNING TOOL
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] text-[#F7F3EB]">
            Get a Realistic Budget Range in 60 Seconds
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B3AEA4]">
            Select your event scale below for an instant planning estimate, then unlock a custom layout and date check with our senior producer.
          </p>
        </div>

        {/* Two-Column Split: Stepper (Left) + Live Estimate Dossier (Right) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Panel: 4-Step Guided Flow */}
          <div className="rounded-sm border border-[rgba(212,175,55,0.22)] bg-[#1C1C24] p-5 sm:p-8 lg:col-span-7">
            {/* Step Progress Rail */}
            <div
              role="tablist"
              aria-label="Estimator steps"
              className="grid grid-cols-4 gap-2 border-b border-[rgba(212,175,55,0.16)] pb-6"
            >
              {STEPS.map((item) => {
                const isActive = step === item.id
                const isCompleted = step > item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setStep(item.id)}
                    className="group flex min-w-0 flex-col items-start gap-2 text-left cursor-pointer focus-visible:outline-[#D4AF37]"
                  >
                    <div className="relative h-0.5 w-full bg-[rgba(247,243,235,0.14)]">
                      {isCompleted ? (
                        <div className="absolute inset-0 bg-[#D4AF37]/55" />
                      ) : null}
                      {isActive ? (
                        <motion.div
                          layoutId="estimator-active-rail"
                          transition={shouldReduce ? { duration: 0.01 } : LUXURY_SPRING}
                          className="absolute inset-0 bg-[#D4AF37]"
                        />
                      ) : null}
                    </div>
                    <span className="flex w-full min-w-0 items-center gap-1.5 text-[11px] font-medium sm:text-xs">
                      <span
                        className={cn(
                          'inline-flex size-4 shrink-0 items-center justify-center rounded-sm text-[10px] font-semibold',
                          isActive
                            ? 'bg-[#D4AF37] text-[#0B0B0E]'
                            : isCompleted
                              ? 'border border-[#D4AF37] text-[#D4AF37]'
                              : 'border border-[rgba(247,243,235,0.2)] text-[#B3AEA4]',
                        )}
                      >
                        {isCompleted ? <Check className="size-3" /> : item.id}
                      </span>
                      <span
                        className={cn(
                          'truncate sm:hidden',
                          isActive ? 'text-[#F7F3EB]' : 'text-[#B3AEA4]',
                        )}
                      >
                        {item.shortTitle}
                      </span>
                      <span
                        className={cn(
                          'hidden truncate sm:inline',
                          isActive ? 'text-[#F7F3EB]' : 'text-[#B3AEA4]',
                        )}
                      >
                        {item.title}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Active Step Body */}
            <div className="min-h-[290px] overflow-x-clip py-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={shouldReduce ? false : { opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduce ? undefined : { opacity: 0, x: -14 }}
                  transition={{ duration: shouldReduce ? 0.01 : 0.22, ease: LUXURY_EASE }}
                >
              {step === 1 ? (
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
                    What kind of event are you planning?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#B3AEA4]">
                    Pick the primary production vertical so we apply the right AV, stage, and decor baselines.
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ESTIMATOR_EVENT_TYPES.map((option) => {
                      const active = eventType === option.id
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setEventType(option.id)
                            setStep(2)
                          }}
                          aria-pressed={active}
                          className={cn(
                            'flex flex-col items-start gap-1.5 rounded-sm border p-4 text-left transition-colors cursor-pointer',
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                              : 'border-[rgba(247,243,235,0.12)] bg-[#141419] hover:border-[rgba(212,175,55,0.45)]',
                          )}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="font-display text-xl font-semibold text-[#F7F3EB]">
                              {option.label}
                            </span>
                            {active ? (
                              <span className="inline-flex size-5 items-center justify-center rounded-sm bg-[#D4AF37] text-[#0B0B0E]">
                                <Check className="size-3.5" />
                              </span>
                            ) : null}
                          </div>
                          <span className="text-xs leading-relaxed text-[#B3AEA4]">
                            {option.subtitle}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
                    Expected guest count?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#B3AEA4]">
                    Crowd scale shapes seating footprint, sound throw, truss rigging, and hospitality desks.
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ESTIMATOR_GUEST_BANDS.map((option) => {
                      const active = guests === option.id
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setGuests(option.id)
                            setStep(3)
                          }}
                          aria-pressed={active}
                          className={cn(
                            'flex flex-col items-start gap-1.5 rounded-sm border p-4 text-left transition-colors cursor-pointer',
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                              : 'border-[rgba(247,243,235,0.12)] bg-[#141419] hover:border-[rgba(212,175,55,0.45)]',
                          )}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="font-display text-2xl font-semibold text-[#F7F3EB]">
                              {option.label}
                            </span>
                            {active ? (
                              <span className="inline-flex size-5 items-center justify-center rounded-sm bg-[#D4AF37] text-[#0B0B0E]">
                                <Check className="size-3.5" />
                              </span>
                            ) : null}
                          </div>
                          <span className="text-xs text-[#B3AEA4]">{option.note}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
                    Choose your production tier
                  </h3>
                  <p className="mt-1.5 text-sm text-[#B3AEA4]">
                    Every tier includes transparent line-item quotes and dedicated show-day floor management.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    {ESTIMATOR_TIERS.map((option) => {
                      const active = tier === option.id
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setTier(option.id)
                            setStep(4)
                          }}
                          aria-pressed={active}
                          className={cn(
                            'flex flex-col items-start gap-2 rounded-sm border p-4 text-left transition-colors cursor-pointer',
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                              : 'border-[rgba(247,243,235,0.12)] bg-[#141419] hover:border-[rgba(212,175,55,0.45)]',
                          )}
                        >
                          <div className="flex w-full items-center justify-between gap-2">
                            <span className="font-display text-xl font-semibold text-[#F7F3EB]">
                              {option.label}
                            </span>
                            {active ? (
                              <span className="inline-flex size-5 items-center justify-center rounded-sm bg-[#D4AF37] text-[#0B0B0E]">
                                <Check className="size-3.5" />
                              </span>
                            ) : null}
                          </div>
                          <p className="text-xs leading-relaxed text-[#B3AEA4]">
                            {option.description}
                          </p>
                          <div className="mt-1 flex flex-wrap gap-2">
                            {option.highlights.map((highlight) => (
                              <span
                                key={highlight}
                                className="rounded-sm bg-[#0B0B0E]/60 px-2 py-0.5 text-[11px] text-[#D8D3C9]"
                              >
                                {highlight}
                              </span>
                            ))}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : null}

              {step === 4 ? (
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
                    Event date &amp; city
                  </h3>
                  <p className="mt-1.5 text-sm text-[#B3AEA4]">
                    Skip the date if your schedule is still open — your estimate updates immediately either way.
                  </p>

                  <div className="mt-6 flex flex-col gap-6">
                    <div>
                      <label
                        htmlFor="estimator-date"
                        className="mb-2 flex items-center gap-2 text-xs font-medium tracking-wide text-[#F7F3EB]"
                      >
                        <Calendar className="size-3.5 text-[#D4AF37]" />
                        Tentative Event Date (Optional)
                      </label>
                      <input
                        id="estimator-date"
                        type="date"
                        min={minDateString}
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="h-12 w-full rounded-sm border border-[rgba(247,243,235,0.16)] bg-[#141419] px-4 text-sm text-[#F7F3EB] transition-colors focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="mb-2 flex items-center gap-2 text-xs font-medium tracking-wide text-[#F7F3EB]">
                        <MapPin className="size-3.5 text-[#D4AF37]" />
                        City / Venue Region
                      </span>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {ESTIMATOR_CITIES.map((option) => {
                          const active = city === option.id
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => setCity(option.id)}
                              aria-pressed={active}
                              className={cn(
                                'flex h-12 items-center justify-between rounded-sm border px-4 text-sm font-medium transition-colors cursor-pointer',
                                active
                                  ? 'border-[#D4AF37] bg-[#D4AF37]/12 text-[#F7F3EB]'
                                  : 'border-[rgba(247,243,235,0.14)] bg-[#141419] text-[#B3AEA4] hover:border-[rgba(212,175,55,0.45)] hover:text-[#F7F3EB]',
                              )}
                            >
                              <span>{option.id}</span>
                              {active ? <Check className="size-4 text-[#D4AF37]" /> : null}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Step Controls */}
            <div className="flex items-center justify-between border-t border-[rgba(212,175,55,0.16)] pt-5">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={step === 1}
                onClick={() => setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : 1))}
              >
                <ArrowLeft data-icon="inline-start" />
                Back
              </Button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-[#B3AEA4] transition-colors hover:text-[#F7F3EB] cursor-pointer"
              >
                <RotateCcw className="size-3.5" />
                Reset
              </button>

              {step < 4 ? (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setStep((prev) => (prev < 4 ? ((prev + 1) as 1 | 2 | 3 | 4) : 4))}
                >
                  Next step
                  <ArrowRight data-icon="inline-end" />
                </Button>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  onClick={handleRequestProposalClick}
                >
                  Lock quote
                  <ArrowRight data-icon="inline-end" />
                </Button>
              )}
            </div>
          </div>

          {/* Right Panel: Live Estimate Output Dossier */}
          <aside
            aria-label="Live event budget estimate"
            className="flex flex-col rounded-sm border border-[rgba(212,175,55,0.34)] bg-[#0B0B0E] p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                PLANNING ESTIMATE
              </span>
              <span className="text-xs text-[#B3AEA4]">INR Ballpark</span>
            </div>

            <div className="mt-4">
              <p
                data-testid="estimator-range"
                className="font-display text-[clamp(2.5rem,4.5vw,3.6rem)] font-semibold leading-none tracking-tight text-[#F7F3EB]"
              >
                {estimate.displayRange}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#B3AEA4]">
                Indicative turnkey range for {selectedType.label.toLowerCase()} production in {city}. Final quotes are itemized after venue walkthrough.
              </p>
            </div>

            <Separator className="my-6" />

            {/* Selected Parameters Summary */}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
              <div>
                <dt className="text-[#B3AEA4]">Event Type</dt>
                <dd className="mt-1 font-medium text-[#F7F3EB]">{selectedType.label}</dd>
              </div>
              <div>
                <dt className="text-[#B3AEA4]">Guests</dt>
                <dd className="mt-1 font-medium text-[#F7F3EB]">{selectedGuests.label}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#B3AEA4]">Production Tier</dt>
                <dd className="mt-1 font-medium text-[#F7F3EB]">{selectedTier.label}</dd>
              </div>
              <div>
                <dt className="text-[#B3AEA4]">Region</dt>
                <dd className="mt-1 font-medium text-[#F7F3EB]">{city}</dd>
              </div>
              <div>
                <dt className="text-[#B3AEA4]">Target Date</dt>
                <dd className="mt-1 font-medium text-[#F7F3EB]">
                  {eventDate ? formatReadableDate(eventDate) : 'Flexible'}
                </dd>
              </div>
            </dl>

            <Separator className="my-6" />

            {/* Typical Budget Split */}
            <div>
              <p className="mb-3 text-xs font-medium tracking-wide text-[#F7F3EB]">
                Typical Production Allocation
              </p>
              <div className="flex flex-col gap-3">
                {estimate.allocations.map((row) => (
                  <div key={row.label} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#B3AEA4]">{row.label}</span>
                      <span className="font-medium text-[#F7F3EB]">{row.percent}%</span>
                    </div>
                    <div className="h-1 w-full overflow-hidden bg-[#1C1C24]">
                      <div
                        className="h-full bg-[#D4AF37]"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3">
              <Button asChild size="lg" className="w-full">
                <a
                  href={whatsappBreakdownUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle data-icon="inline-start" />
                  Send This Breakdown on WhatsApp
                </a>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full"
                onClick={handleDiscussWithConcierge}
              >
                <Sparkles data-icon="inline-start" />
                Discuss Estimate with AI Concierge
              </Button>
              <button
                type="button"
                onClick={handleRequestProposalClick}
                className="mt-1 py-1.5 text-center text-xs font-medium text-[#D4AF37] underline-offset-4 transition-colors hover:text-[#E5C558] hover:underline cursor-pointer"
              >
                Or jump to the 5-field Proposal Form ↓
              </button>
            </div>
            <p className="mt-3 text-center text-[11px] text-[#B3AEA4]">
              Excludes venue rental &amp; catering unless bundled. Direct senior producer review included.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
