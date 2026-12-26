import { useState } from 'react'
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BRAND, DEFAULT_WHATSAPP_URL, PAGE_META } from '@/data/omegaContent'
import {
  EventEstimator,
  type EstimatorPrefillPayload,
} from '@/components/EventEstimator'
import { InquiryForm } from '@/components/InquiryForm'
import { Button } from '@/components/ui/button'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export function Contact() {
  useDocumentMeta({ ...PAGE_META.contact, path: '/contact' })
  const [estimatorPrefill, setEstimatorPrefill] =
    useState<EstimatorPrefillPayload | null>(null)

  return (
    <>
      <section
        id="inquiry"
        className="scroll-mt-24 bg-[#0B0B0E] pb-20 pt-16 sm:pb-24 sm:pt-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left: Asansol Office Details & Direct CTAs */}
            <div className="lg:col-span-5">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
                  BOOK YOUR DATE
                </span>
              </div>
              <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-semibold leading-[1.06] text-[#F7F3EB]">
                Speak Directly With Our Senior Producer.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#B3AEA4]">
                Whether you are locking a winter wedding date, scheduling an industrial gala in Durgapur, or booking a playback headliner, we review venue specs before quoting a single rupee.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button asChild size="lg">
                  <a
                    href={DEFAULT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle data-icon="inline-start" />
                    WhatsApp Our Planners
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={BRAND.phoneHref}>
                    <Phone data-icon="inline-start" />
                    Call {BRAND.phoneDisplay}
                  </a>
                </Button>
              </div>

              <div className="mt-10 flex flex-col gap-6 border-t border-[rgba(212,175,55,0.2)] pt-8">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#F7F3EB]">
                      Asansol Headquarters
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[#B3AEA4]">
                      {BRAND.addressLine1}
                      <br />
                      {BRAND.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 size-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#F7F3EB]">
                      Studio Hours
                    </h2>
                    <p className="mt-1 text-sm text-[#B3AEA4]">{BRAND.hours}</p>
                  </div>
                </div>

                <div className="border-t border-[rgba(212,175,55,0.14)] pt-6">
                  <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF37]">
                    REGIONS COVERED
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {BRAND.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-sm border border-[rgba(212,175,55,0.2)] bg-[#141419] px-3 py-1.5 text-xs text-[#F7F3EB]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 5-Field Validated Form */}
            <div className="lg:col-span-7">
              <InquiryForm prefill={estimatorPrefill} />
            </div>
          </div>
        </div>
      </section>

      <EventEstimator
        onRequestProposal={setEstimatorPrefill}
        compactHeader
      />
    </>
  )
}
