import { useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import {
  BRAND,
  DEFAULT_WHATSAPP_URL,
  HERO_CONTENT,
  PAGE_META,
} from '@/data/omegaContent'
import { Hero } from '@/components/Hero'
import { ServicesGrid } from '@/components/ServicesGrid'
import {
  EventEstimator,
  type EstimatorPrefillPayload,
} from '@/components/EventEstimator'
import { PortfolioGallery } from '@/components/PortfolioGallery'
import { ProcessSection } from '@/components/ProcessSection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { FaqSection } from '@/components/FaqSection'
import { InquiryForm } from '@/components/InquiryForm'
import { Button } from '@/components/ui/button'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export function Home() {
  useDocumentMeta({ ...PAGE_META.home, path: '/' })
  const [estimatorPrefill, setEstimatorPrefill] =
    useState<EstimatorPrefillPayload | null>(null)

  return (
    <>
      <Hero />
      <ServicesGrid />
      <EventEstimator onRequestProposal={setEstimatorPrefill} />
      <PortfolioGallery limit={6} showViewAllLink />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />

      {/* Final High-Contrast CTA Band + Compact Inquiry Form */}
      <section
        id="inquiry"
        className="border-t border-[rgba(212,175,55,0.22)] bg-[#0B0B0E] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="flex flex-col justify-center lg:col-span-6 lg:pr-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
                  DIRECT PRODUCTION DESK
                </span>
              </div>
              <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.7rem)] font-semibold leading-[1.06] text-[#F7F3EB]">
                Peak Dates Fill Fast Across Asansol &amp; Durgapur.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B3AEA4]">
                Tell us your event type and tentative window. You will speak directly with a senior Omega producer — never a call center — and receive a transparent, line-by-line quote after venue review.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
                    {BRAND.phoneDisplay}
                  </a>
                </Button>
              </div>

              <p className="mt-5 text-xs tracking-wide text-[#B3AEA4]">
                {HERO_CONTENT.ctaTrustLine}
              </p>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[rgba(212,175,55,0.18)] pt-8">
                <div>
                  <p className="text-xs text-[#B3AEA4]">Headquarters</p>
                  <p className="mt-1 text-sm font-medium text-[#F7F3EB]">
                    {BRAND.addressLine1}
                  </p>
                  <p className="text-xs text-[#B3AEA4]">{BRAND.addressLine2}</p>
                </div>
                <div>
                  <p className="text-xs text-[#B3AEA4]">Planning Hours</p>
                  <p className="mt-1 text-sm font-medium text-[#F7F3EB]">
                    {BRAND.hours}
                  </p>
                  <p className="text-xs text-[#B3AEA4]">
                    Walk-in &amp; site visits by slot
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <InquiryForm prefill={estimatorPrefill} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
