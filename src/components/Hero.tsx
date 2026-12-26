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
    <>
      {/* Illuminated Midnight Hero with glowing golden chandelier ballroom */}
      <section className="relative overflow-hidden bg-[#16151C]">
        <div className="absolute inset-0">
          <SafeImage
            src={HERO_CONTENT.heroImage}
            alt={HERO_CONTENT.heroImageAlt}
            loading="eager"
            fetchPriority="high"
            containerClassName="size-full bg-[#16151C]"
            className="object-center"
            fallbackLabel="Omega Event Management — Asansol"
          />
          {/* Lighter directional scrim (0.78 -> 0.22) so chandeliers & floral arches GLOW */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(96deg,rgba(22,21,28,0.86)_0%,rgba(22,21,28,0.68)_42%,rgba(22,21,28,0.28)_76%,rgba(22,21,28,0.34)_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,21,28,0.44)_0%,rgba(22,21,28,0.08)_35%,rgba(22,21,28,0.56)_100%)]"
          />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-20 lg:min-h-[min(calc(100svh-12rem),680px)] lg:px-10 lg:py-20">
          <div className="max-w-2xl lg:max-w-3xl">
            <div className="mb-4 flex items-center gap-3 sm:mb-5">
              <span className="h-px w-8 shrink-0 bg-[#D4AF37] sm:w-10" aria-hidden="true" />
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#F0D882] sm:text-xs">
                {HERO_CONTENT.eyebrow}
              </p>
            </div>

            <h1 className="font-display text-[clamp(2.15rem,7.2vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#FAF7F2] [text-shadow:0_2px_20px_rgba(22,21,28,0.45)]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F2ECE1] sm:mt-6 sm:text-[17px] [text-shadow:0_1px_12px_rgba(22,21,28,0.55)]">
              {HERO_CONTENT.subheadline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <Button size="lg" onClick={scrollToEstimator} className="w-full sm:w-auto">
                <Calculator data-icon="inline-start" />
                {HERO_CONTENT.primaryCta}
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-[rgba(250,247,242,0.52)] bg-[#16151C]/42 text-[#FAF7F2] backdrop-blur-sm hover:border-[#D4AF37] hover:bg-[#16151C]/70 sm:w-auto"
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

            <p className="mt-4 text-xs tracking-wide text-[#EFE8DA] sm:mt-5 sm:text-sm [text-shadow:0_1px_10px_rgba(22,21,28,0.65)]">
              {HERO_CONTENT.trustStrip}
            </p>
          </div>
        </div>
      </section>

      {/* Instant Silk Champagne Proof Bar — bright editorial lift right under Hero */}
      <section
        aria-label="Omega credentials"
        className="border-b border-[rgba(184,142,40,0.24)] bg-[#F2ECE1]"
      >
        <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 sm:py-8 lg:px-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
            {PROOF_BAR_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 border-l-2 border-[#B88E28] pl-4"
              >
                <span className="inline-flex items-center gap-1.5 font-display text-xl font-semibold text-[#1A1714] sm:text-2xl">
                  {item.label.includes('4.7★') ? (
                    <>
                      <span>4.7</span>
                      <Star className="size-4 fill-[#B88E28] text-[#B88E28]" aria-hidden="true" />
                      <span>Rated</span>
                    </>
                  ) : (
                    item.label
                  )}
                </span>
                <span className="text-xs text-[#5C554B] sm:text-sm">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
