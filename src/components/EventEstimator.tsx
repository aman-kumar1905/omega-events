import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  MapPin,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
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
  city?: string
  guestCount?: string
  estimateRange?: string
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
      city,
      guestCount: selectedGuests.label,
      estimateRange: estimate.displayRange,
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
    openWithEstimate({
      eventType: selectedType.label,
      guestCount: selectedGuests.label,
      tier: selectedTier.label,
      city,
      eventDate: eventDate ? readableDate : '',
      estimateRange: estimate.displayRange,
      promptText: `${selectedType.label} • ${selectedGuests.label} • ${city} • ${estimate.displayRange}`,
    })
  }

  const jumpToBreakdown = () => {
    document.getElementById('estimator-dossier')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
      className="relative overflow-hidden bg-[#16151C] py-16 text-[#FAF7F2] sm:py-24"
    >
      {/* Subtle warm radial gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,rgba(22,21,28,0)_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,rgba(22,21,28,0)_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className={cn('max-w-2xl', compactHeader ? 'mb-7' : 'mb-10')}>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
            60-SECOND PLANNING TOOL
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#FAF7F2]">
            Get a Realistic Budget Range in 60 Seconds
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#C6BFB3] sm:text-base">
            Select your event scale below for an instant planning estimate, then unlock a custom layout and date check with our senior producer.
          </p>
        </div>

        {/* Mobile Live Estimate Strip (<lg) so users see real-time pricing without scrolling */}
        <div className="mb-5 flex items-center justify-between gap-3 rounded-sm border border-[rgba(212,175,55,0.38)] bg-[#211F2A] px-4 py-3 lg:hidden">
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wide text-[#D4AF37]">
              LIVE ESTIMATE • {city}
            </p>
            <p className="font-display text-2xl font-semibold leading-tight text-[#FAF7F2]">
              {estimate.displayRange}
            </p>
          </div>
          <button
            type="button"
            onClick={jumpToBreakdown}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-[rgba(212,175,55,0.42)] bg-[#16151C] px-3 py-2 text-xs font-medium text-[#FAF7F2] cursor-pointer"
          >
            View Breakdown
            <ArrowDown className="size-3.5 text-[#D4AF37]" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left: 4-Step Guided Flow */}
          <div className="rounded-sm border border-[rgba(212,175,55,0.24)] bg-[#211F2A] p-5 sm:p-7 lg:col-span-7">
            <div
              role="tablist"
              aria-label="Estimator steps"
              className="grid grid-cols-4 gap-2 border-b border-[rgba(212,175,55,0.18)] pb-5"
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
                    <div className="relative h-0.5 w-full bg-[rgba(250,247,242,0.14)]">
                      {isCompleted ? (
                        <div className="absolute inset-0 bg-[#D4AF37]/60" />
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
                            ? 'bg-[#D4AF37] text-[#16151C]'
                            : isCompleted
                              ? 'border border-[#D4AF37] text-[#D4AF37]'
                              : 'border border-[rgba(250,247,242,0.22)] text-[#C6BFB3]',
                        )}
                      >
                        {isCompleted ? <Check className="size-3" /> : item.id}
                      </span>
                      <span className={cn('truncate sm:hidden', isActive ? 'text-[#FAF7F2]' : 'text-[#C6BFB3]')}>
                        {item.shortTitle}
                      </span>
                      <span className={cn('hidden truncate sm:inline', isActive ? 'text-[#FAF7F2]' : 'text-[#C6BFB3]')}>
                        {item.title}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="min-h-[280px] overflow-x-clip py-6">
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
                      <h3 className="font-display text-2xl font-semibold text-[#FAF7F2] sm:text-3xl">
                        What kind of event are you planning?
                      </h3>
                      <p className="mt-1.5 text-sm text-[#C6BFB3]">
                        Pick the primary vertical so we apply realistic decor, AV, and artist baselines.
                      </p>
                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                                  ? 'border-[#D4AF37] bg-[#D4AF37]/14'
                                  : 'border-[rgba(250,247,242,0.14)] bg-[#16151C] hover:border-[rgba(212,175,55,0.5)]',
                              )}
                            >
                              <div className="flex w-full items-center justify-between gap-2">
                                <span className="font-display text-xl font-semibold text-[#FAF7F2]">
                                  {option.label}
                                </span>
                                {active ? (
                                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm bg-[#D4AF37] text-[#16151C]">
                                    <Check className="size-3.5" />
                                  </span>
                                ) : null}
                              </div>
                              <span className="text-xs leading-relaxed text-[#C6BFB3]">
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
                      <h3 className="font-display text-2xl font-semibold text-[#FAF7F2] sm:text-3xl">
                        Expected guest count?
                      </h3>
                      <p className="mt-1.5 text-sm text-[#C6BFB3]">
                        Crowd scale shapes seating footprint, sound throw, truss rigging, and hospitality desks.
                      </p>
                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                                  ? 'border-[#D4AF37] bg-[#D4AF37]/14'
                                  : 'border-[rgba(250,247,242,0.14)] bg-[#16151C] hover:border-[rgba(212,175,55,0.5)]',
                              )}
                            >
                              <div className="flex w-full items-center justify-between gap-2">
                                <span className="font-display text-2xl font-semibold text-[#FAF7F2]">
                                  {option.label}
                                </span>
                                {active ? (
                                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm bg-[#D4AF37] text-[#16151C]">
                                    <Check className="size-3.5" />
                                  </span>
                                ) : null}
                              </div>
                              <span className="text-xs text-[#C6BFB3]">{option.note}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ) : null}

                  {step === 3 ? (
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#FAF7F2] sm:text-3xl">
                        Choose your production tier
                      </h3>
                      <p className="mt-1.5 text-sm text-[#C6BFB3]">
                        Every tier includes transparent line-item quotes and dedicated show-day floor management.
                      </p>
                      <div className="mt-5 flex flex-col gap-3">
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
                                  ? 'border-[#D4AF37] bg-[#D4AF37]/14'
                                  : 'border-[rgba(250,247,242,0.14)] bg-[#16151C] hover:border-[rgba(212,175,55,0.5)]',
                              )}
                            >
                              <div className="flex w-full items-center justify-between gap-2">
                                <span className="font-display text-xl font-semibold text-[#FAF7F2]">
                                  {option.label}
                                </span>
                                {active ? (
                                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm bg-[#D4AF37] text-[#16151C]">
                                    <Check className="size-3.5" />
                                  </span>
                                ) : null}
                              </div>
                              <p className="text-xs leading-relaxed text-[#C6BFB3]">
                                {option.description}
                              </p>
                              <div className="mt-1 flex flex-wrap gap-2">
                                {option.highlights.map((highlight) => (
                                  <span
                                    key={highlight}
                                    className="rounded-sm bg-[#211F2A] px-2 py-0.5 text-[11px] text-[#E5DFD4]"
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
                      <h3 className="font-display text-2xl font-semibold text-[#FAF7F2] sm:text-3xl">
                        Event date &amp; city
                      </h3>
                      <p className="mt-1.5 text-sm text-[#C6BFB3]">
                        Skip the date if your schedule is still open — your estimate updates immediately either way.
                      </p>

                      <div className="mt-5 flex flex-col gap-5">
                        <div>
                          <label
                            htmlFor="estimator-date"
                            className="mb-2 flex items-center gap-2 text-xs font-medium tracking-wide text-[#FAF7F2]"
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
                            className="h-12 w-full rounded-sm border border-[rgba(250,247,242,0.18)] bg-[#16151C] px-4 text-sm text-[#FAF7F2] transition-colors focus:border-[#D4AF37] focus:outline-none"
                          />
                        </div>

                        <div>
                          <span className="mb-2 flex items-center gap-2 text-xs font-medium tracking-wide text-[#FAF7F2]">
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
                                      ? 'border-[#D4AF37] bg-[#D4AF37]/14 text-[#FAF7F2]'
                                      : 'border-[rgba(250,247,242,0.14)] bg-[#16151C] text-[#C6BFB3] hover:border-[rgba(212,175,55,0.5)] hover:text-[#FAF7F2]',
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

            <div className="flex items-center justify-between border-t border-[rgba(212,175,55,0.18)] pt-4">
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
                className="inline-flex items-center gap-1.5 text-xs text-[#C6BFB3] transition-colors hover:text-[#FAF7F2] cursor-pointer"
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

          {/* Right: Live Estimate Dossier with subtle warm gold sheen */}
          <aside
            id="estimator-dossier"
            aria-label="Live event budget estimate"
            className="flex scroll-mt-24 flex-col rounded-sm border border-[rgba(212,175,55,0.42)] bg-[linear-gradient(160deg,#25222F_0%,#1A1822_62%,#16151C_100%)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-7 lg:sticky lg:top-28 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
                PLANNING ESTIMATE
              </span>
              <span className="text-xs text-[#C6BFB3]">INR Ballpark</span>
            </div>

            <div className="mt-3">
              <p
                data-testid="estimator-range"
                className="font-display text-[clamp(2.4rem,4.4vw,3.5rem)] font-semibold leading-none tracking-tight text-[#FAF7F2]"
              >
                {estimate.displayRange}
              </p>
              <p className="mt-3 rounded-sm border border-[rgba(212,175,55,0.2)] bg-[#16151C]/65 px-3 py-2 text-xs leading-relaxed text-[#E5DFD4]">
                <strong className="font-semibold text-[#D4AF37]">Typically covers:</strong>{' '}
                {selectedType.typicallyCovers}.
              </p>
            </div>

            <Separator className="my-5 bg-[rgba(212,175,55,0.2)]" />

            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              <div>
                <dt className="text-[#C6BFB3]">Event Type</dt>
                <dd className="mt-0.5 font-medium text-[#FAF7F2]">{selectedType.label}</dd>
              </div>
              <div>
                <dt className="text-[#C6BFB3]">Guests</dt>
                <dd className="mt-0.5 font-medium text-[#FAF7F2]">{selectedGuests.label}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#C6BFB3]">Production Tier</dt>
                <dd className="mt-0.5 font-medium text-[#FAF7F2]">{selectedTier.label}</dd>
              </div>
              <div>
                <dt className="text-[#C6BFB3]">Region</dt>
                <dd className="mt-0.5 font-medium text-[#FAF7F2]">{city}</dd>
              </div>
              <div>
                <dt className="text-[#C6BFB3]">Target Date</dt>
                <dd className="mt-0.5 font-medium text-[#FAF7F2]">
                  {eventDate ? formatReadableDate(eventDate) : 'Flexible'}
                </dd>
              </div>
            </dl>

            <Separator className="my-5 bg-[rgba(212,175,55,0.2)]" />

            <div>
              <p className="mb-3 text-xs font-medium tracking-wide text-[#FAF7F2]">
                Typical Production Allocation
              </p>
              <div className="flex flex-col gap-2.5">
                {estimate.allocations.map((row) => (
                  <div key={row.label} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#C6BFB3]">{row.label}</span>
                      <span className="font-medium text-[#FAF7F2]">{row.percent}%</span>
                    </div>
                    <div className="h-1 w-full overflow-hidden bg-[#16151C]">
                      <div
                        className="h-full bg-[#D4AF37]"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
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
                className="mt-1 py-1 text-center text-xs font-medium text-[#D4AF37] underline-offset-4 transition-colors hover:text-[#E5C558] hover:underline cursor-pointer"
              >
                Or jump to the 5-field Proposal Form ↓
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 border-t border-[rgba(212,175,55,0.16)] pt-3.5 text-[11px] text-[#C6BFB3]">
              <ShieldCheck className="size-3.5 shrink-0 text-[#D4AF37]" />
              <span>Reviewed by Omega’s Senior Production Desk • Est. {BRAND.foundedYear}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
