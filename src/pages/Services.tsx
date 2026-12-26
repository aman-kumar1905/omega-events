import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, MessageCircle } from 'lucide-react'
import {
  BRAND,
  PAGE_META,
  SERVICE_VERTICALS,
} from '@/data/omegaContent'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SafeImage } from '@/components/ui/safe-image'
import { ProcessSection } from '@/components/ProcessSection'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

const SHORT_VERTICAL_LABELS: Record<string, string> = {
  weddings: 'Weddings & Sangeet',
  'dj-parties': 'DJ & Private Parties',
  corporate: 'Corporate & Dealer Meets',
  concerts: 'Concerts & Fests',
  celebrity: 'Celebrity & Artists',
  destination: 'Destination & Brands',
}

export function Services() {
  useDocumentMeta({ ...PAGE_META.services, path: '/services' })

  return (
    <>
      {/* Editorial Page Header */}
      <section className="border-b border-[rgba(212,175,55,0.18)] bg-[#0B0B0E] pb-16 pt-16 sm:pb-20 sm:pt-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#D4AF37]" aria-hidden="true" />
            <span className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
              PRODUCTION CAPABILITIES
            </span>
          </div>
          <h1 className="max-w-4xl font-display text-[clamp(2.5rem,5vw,4.2rem)] font-semibold leading-[1.06] text-[#F7F3EB]">
            Six Verticals Built Under One Roof for West Bengal.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B3AEA4] sm:text-lg">
            Book Omega Event Management for turnkey end-to-end production across Asansol, Durgapur, and Kolkata — or commission a single specialist desk for weddings, DJ nights, corporate galas, concerts, celebrities, or destination activations.
          </p>

          {/* Anchor Jump Pills */}
          <div className="mt-9 flex flex-wrap gap-2.5">
            {SERVICE_VERTICALS.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-sm border border-[rgba(212,175,55,0.26)] bg-[#141419] px-4 py-2 text-xs font-medium text-[#F7F3EB] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                {service.index} — {SHORT_VERTICAL_LABELS[service.id] ?? service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed 4-Vertical Breakdown */}
      <section className="bg-[#0B0B0E]">
        {SERVICE_VERTICALS.map((service, idx) => {
          const isEven = idx % 2 === 1
          const waUrl = buildWhatsAppUrl(
            BRAND.whatsappDigits,
            `Hi Omega Events team, I would like a detailed quote for "${service.title}". Please share availability and next steps.`,
          )

          return (
            <article
              key={service.id}
              id={service.id}
              className={cn(
                'scroll-mt-24 border-b border-[rgba(212,175,55,0.16)] py-16 sm:py-24',
                isEven ? 'bg-[#141419]' : 'bg-[#0B0B0E]',
              )}
            >
              <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-10">
                <div
                  className={cn(
                    'lg:col-span-6',
                    isEven ? 'lg:order-2' : 'lg:order-1',
                  )}
                >
                  <div className="relative overflow-hidden rounded-sm border border-[rgba(212,175,55,0.2)]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      containerClassName="aspect-[4/3] w-full"
                      fallbackLabel={service.title}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,14,0.06)_0%,rgba(11,11,14,0.04)_52%,rgba(11,11,14,0.58)_100%)]"
                    />
                  </div>
                </div>

                <div
                  className={cn(
                    'flex flex-col lg:col-span-6',
                    isEven ? 'lg:order-1' : 'lg:order-2',
                  )}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-2xl font-semibold text-[#D4AF37]">
                      {service.index}
                    </span>
                    <Badge>{service.categoryTag}</Badge>
                  </div>

                  <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] text-[#F7F3EB]">
                    {service.title}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-[#B3AEA4]">
                    {service.detailedOverview}
                  </p>

                  <div className="mt-7">
                    <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37]">
                      KEY DELIVERABLES
                    </h3>
                    <ul className="mt-4 flex flex-col gap-3">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#F7F3EB]"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-[#D4AF37]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex items-center gap-2 border-t border-[rgba(212,175,55,0.16)] pt-5 text-xs text-[#B3AEA4]">
                    <Clock className="size-4 shrink-0 text-[#D4AF37]" />
                    <span>
                      <strong className="font-medium text-[#F7F3EB]">Lead Time:</strong>{' '}
                      {service.leadTime}
                    </span>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="default">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle data-icon="inline-start" />
                        WhatsApp for This Vertical
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="default">
                      <Link to="/#estimator">
                        Estimate Budget
                        <ArrowRight data-icon="inline-end" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </section>

      <ProcessSection />

      {/* Bottom CTA */}
      <section className="border-t border-[rgba(212,175,55,0.2)] bg-[#0B0B0E] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#F7F3EB] sm:text-4xl">
              Need a custom combination of decor, AV &amp; artists?
            </h2>
            <p className="mt-2 text-sm text-[#B3AEA4]">
              Tell us your date and venue — we prepare a single itemized quote with zero hidden add-ons.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link to="/contact#inquiry">
              Request Proposal
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
