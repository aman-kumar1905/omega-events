import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { DEFAULT_WHATSAPP_URL, PAGE_META } from '@/data/omegaContent'
import { PortfolioGallery } from '@/components/PortfolioGallery'
import { Button } from '@/components/ui/button'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export function Portfolio() {
  useDocumentMeta({ ...PAGE_META.portfolio, path: '/portfolio' })

  return (
    <>
      <section className="border-b border-[rgba(184,142,40,0.22)] bg-[#F2ECE1] pb-12 pt-12 text-[#1A1714] sm:pb-14 sm:pt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#B88E28]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.2em] text-[#9D761B]">
              EVENT ARCHIVE — ASANSOL, DURGAPUR &amp; KOLKATA
            </span>
          </div>
          <h1 className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.06] text-[#1A1714]">
            Stages, Mandaps &amp; Live Nights Produced Under Pressure.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C554B] sm:text-lg">
            Filter by category below and click any event to inspect venue scale, location, and technical production scope.
          </p>
        </div>
      </section>

      <PortfolioGallery
        heading="All Productions"
        subheading="Curated demo photography tagged for final client swap with verified West Bengal show imagery."
      />

      <section className="bg-[#16151C] py-14 text-[#FAF7F2] sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
              Planning a wedding, summit, or concert?
            </h2>
            <p className="mt-2 text-sm text-[#C6BFB3]">
              Check realistic production budgets in 60 seconds or message our planning desk directly.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/#estimator">
                Open Budget Estimator
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle data-icon="inline-start" />
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
