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

      {/* Final High-Contrast Illuminated Midnight CTA Band + Alabaster Form */}
      <section
        id="inquiry"
        className="relative overflow-hidden bg-[#16151C] py-16 text-[#FAF7F2] sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 size-[460px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(22,21,28,0)_68%)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-10 bg-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37]">
                  DIRECT PRODUCTION DESK
                </span>
              </div>
              <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-semibold leading-[1.06] text-[#FAF7F2]">
                Peak Dates Fill Fast Across Asansol, Durgapur &amp; Kolkata.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C6BFB3] sm:text-base">
                Tell us your event type and tentative window. You will speak directly with a senior Omega producer — never a call center — and receive a transparent, line-by-line quote after venue review.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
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

              <p className="mt-4 text-xs tracking-wide text-[#C6BFB3]">
                {HERO_CONTENT.ctaTrustLine}
              </p>

              <div className="mt-9 grid grid-cols-1 gap-5 border-t border-[rgba(212,175,55,0.22)] pt-7 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#D4AF37]">Headquarters</p>
                  <p className="mt-1 text-sm font-medium text-[#FAF7F2]">
                    {BRAND.addressLine1}
                  </p>
                  <p className="text-xs text-[#C6BFB3]">{BRAND.addressLine2}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#D4AF37]">Planning Hours</p>
                  <p className="mt-1 text-sm font-medium text-[#FAF7F2]">
                    {BRAND.hours}
                  </p>
                  <p className="text-xs text-[#C6BFB3]">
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
