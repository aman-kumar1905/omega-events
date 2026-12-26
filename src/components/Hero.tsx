import { Calculator, MessageCircle, Star } from 'lucide-react'
import { DEFAULT_WHATSAPP_URL, HERO_CONTENT, PROOF_BAR_ITEMS } from '@/data/omegaContent'
import { Button } from '@/components/ui/button'
import { SafeImage } from '@/components/ui/safe-image'

export function Hero() {
  const scrollToEstimator = () => {
    const el = document.getElementById('estimator')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative overflow-hidden bg-[#0B0B0E]">
      {/* Full-bleed background photograph with architectural dark vignette */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_CONTENT.heroImage}
          alt={HERO_CONTENT.heroImageAlt}
          loading="eager"
          fetchPriority="high"
          containerClassName="size-full"
          className="object-center"
          fallbackLabel="Omega Event Management — Asansol"
        />
        {/* Left-to-right + bottom atmospheric obsidian scrim for effortless readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(96deg,rgba(11,11,14,0.96)_0%,rgba(11,11,14,0.88)_46%,rgba(11,11,14,0.52)_78%,rgba(11,11,14,0.68)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,14,0.55)_0%,rgba(11,11,14,0.12)_35%,rgba(11,11,14,0.85)_88%,rgba(11,11,14,1)_100%)]"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative mx-auto flex max-w-7xl flex-col justify-between px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:min-h-[min(calc(100svh-5rem),790px)] lg:px-10 lg:pb-10 lg:pt-14">
        <div className="my-auto max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 shrink-0 bg-[#D4AF37]" aria-hidden="true" />
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
              {HERO_CONTENT.eyebrow}
            </p>
          </div>

          <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#F7F3EB]">
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8D3C9] sm:text-[17px]">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Button size="lg" onClick={scrollToEstimator} className="w-full sm:w-auto">
              <Calculator data-icon="inline-start" />
              {HERO_CONTENT.primaryCta}
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full border-[rgba(212,175,55,0.48)] bg-[#0B0B0E]/45 backdrop-blur-sm sm:w-auto"
            >
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle data-icon="inline-start" />
                {HERO_CONTENT.secondaryCta}
              </a>
            </Button>
          </div>

          <p className="mt-4 text-xs tracking-wide text-[#B3AEA4] sm:text-sm">
            {HERO_CONTENT.trustStrip}
          </p>
        </div>

        {/* Proof Bar Ledger */}
        <div className="mt-10 border-t border-[rgba(212,175,55,0.22)] pt-6 lg:mt-12 lg:pr-44">
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
            {PROOF_BAR_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 border-l border-[rgba(212,175,55,0.28)] pl-4"
              >
                <span className="inline-flex items-center gap-1.5 font-display text-xl font-semibold text-[#F7F3EB] sm:text-2xl">
                  {item.label.includes('4.7★') ? (
                    <>
                      <span>4.7</span>
                      <Star className="size-4 fill-[#D4AF37] text-[#D4AF37]" aria-hidden="true" />
                      <span>Rated</span>
                    </>
                  ) : (
                    item.label
                  )}
                </span>
                <span className="text-xs text-[#B3AEA4] sm:text-sm">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
