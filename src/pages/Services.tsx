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
      <section className="border-b border-[rgba(184,142,40,0.24)] bg-[#F2ECE1] pb-12 pt-12 text-[#1A1714] sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#B88E28]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#9D761B]">
              PRODUCTION CAPABILITIES
            </span>
          </div>
          <h1 className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.06] text-[#1A1714]">
            Six Verticals Built Under One Roof for West Bengal.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C554B] sm:text-lg">
            Book Omega Event Management for turnkey end-to-end production across Asansol, Durgapur, and Kolkata — or commission a single specialist desk for weddings, DJ nights, corporate galas, concerts, celebrities, or destination activations.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {SERVICE_VERTICALS.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-sm border border-[rgba(184,142,40,0.34)] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#1A1714] transition-colors hover:border-[#B88E28] hover:text-[#9D761B]"
              >
                {service.index} — {SHORT_VERTICAL_LABELS[service.id] ?? service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF7F2]">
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
                'scroll-mt-24 border-b border-[rgba(184,142,40,0.2)] py-14 sm:py-20',
                isEven ? 'bg-[#F2ECE1]' : 'bg-[#FAF7F2]',
              )}
            >
              <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-10">
                <div className={cn('lg:col-span-6', isEven ? 'lg:order-2' : 'lg:order-1')}>
                  <div className="overflow-hidden rounded-sm border border-[rgba(184,142,40,0.26)] bg-[#FFFFFF] p-2 shadow-[0_12px_36px_rgba(26,23,20,0.06)]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      containerClassName="aspect-[4/3] w-full rounded-[2px]"
                      fallbackLabel={service.title}
                    />
                  </div>
                </div>

                <div className={cn('flex flex-col lg:col-span-6', isEven ? 'lg:order-1' : 'lg:order-2')}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-2xl font-semibold text-[#9D761B]">
                      {service.index}
                    </span>
                    <Badge>{service.categoryTag}</Badge>
                  </div>

                  <h2 className="mt-3 font-display text-[clamp(1.9rem,3.5vw,3rem)] font-semibold leading-[1.08] text-[#1A1714]">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C554B] sm:text-base">
                    {service.detailedOverview}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-xs font-semibold tracking-[0.18em] text-[#9D761B]">
                      KEY DELIVERABLES
                    </h3>
                    <ul className="mt-3.5 flex flex-col gap-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1A1714]"
                        >
                          <Check className="mt-0.5 size-4 shrink-0 text-[#9D761B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-[rgba(184,142,40,0.22)] pt-4 text-xs text-[#5C554B]">
                    <Clock className="size-4 shrink-0 text-[#9D761B]" />
                    <span>
                      <strong className="font-semibold text-[#1A1714]">Lead Time:</strong>{' '}
                      {service.leadTime}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="default" variant="dark">
                      <a href={waUrl} target="_blank" rel="noopener noreferrer">
                        <MessageCircle data-icon="inline-start" className="text-[#D4AF37]" />
                        WhatsApp for This Vertical
                      </a>
                    </Button>
                    <Button asChild variant="outlineLight" size="default">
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

      <section className="bg-[#16151C] py-14 text-[#FAF7F2] sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
              Need a custom combination of decor, AV &amp; artists?
            </h2>
            <p className="mt-2 text-sm text-[#C6BFB3]">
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
