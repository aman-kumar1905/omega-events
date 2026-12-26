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
        className="scroll-mt-24 bg-[#FAF7F2] pb-16 pt-12 text-[#1A1714] sm:pb-24 sm:pt-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-10 bg-[#B88E28]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.2em] text-[#9D761B]">
                  BOOK YOUR DATE
                </span>
              </div>
              <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.8rem)] font-semibold leading-[1.06] text-[#1A1714]">
                Speak Directly With Our Senior Producer.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#5C554B] sm:text-base">
                Whether you are locking a winter wedding date, scheduling an industrial gala in Durgapur, or booking a playback headliner, we review venue specs before quoting a single rupee.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button asChild size="lg" variant="dark">
                  <a
                    href={DEFAULT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle data-icon="inline-start" className="text-[#D4AF37]" />
                    WhatsApp Our Planners
                  </a>
                </Button>
                <Button asChild variant="outlineLight" size="lg">
                  <a href={BRAND.phoneHref}>
                    <Phone data-icon="inline-start" className="text-[#9D761B]" />
                    Call {BRAND.phoneDisplay}
                  </a>
                </Button>
              </div>

              <div className="mt-9 flex flex-col gap-5 border-t border-[rgba(184,142,40,0.28)] pt-7">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-[#9D761B]" />
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#1A1714]">
                      Asansol Headquarters
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[#5C554B]">
                      {BRAND.addressLine1}
                      <br />
                      {BRAND.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 size-5 shrink-0 text-[#9D761B]" />
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#1A1714]">
                      Studio Hours
                    </h2>
                    <p className="mt-1 text-sm text-[#5C554B]">{BRAND.hours}</p>
                  </div>
                </div>

                <div className="border-t border-[rgba(184,142,40,0.2)] pt-5">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#9D761B]">
                    REGIONS COVERED
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {BRAND.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-sm border border-[rgba(184,142,40,0.28)] bg-[#F2ECE1] px-3 py-1.5 text-xs font-medium text-[#1A1714]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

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
