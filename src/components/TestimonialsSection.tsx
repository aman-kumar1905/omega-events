import { Star } from 'lucide-react'
import { BRAND, TESTIMONIALS } from '@/data/omegaContent'
import { LuxuryReveal } from '@/components/MotionPrimitives'

export function TestimonialsSection() {
  return (
    <section className="bg-[#FAF7F2] py-16 text-[#1A1714] sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[rgba(184,142,40,0.28)] pb-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#9D761B]">
              CLIENT VOICES
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#1A1714]">
              Trusted Across Asansol Since 2013
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#5C554B]">
            <div className="flex items-center text-[#B88E28]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((index) => (
                <Star key={index} className="size-4 fill-current" />
              ))}
            </div>
            <span>
              <strong className="font-semibold text-[#1A1714]">{BRAND.rating}★</strong> from {BRAND.reviewCount} reviews
            </span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-0">
          {TESTIMONIALS.map((item, idx) => (
            <LuxuryReveal
              key={item.author}
              delay={idx * 0.06}
              className={
                idx > 0
                  ? 'flex flex-col justify-between border-t border-[rgba(184,142,40,0.24)] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0'
                  : 'flex flex-col justify-between lg:pr-10'
              }
            >
              <figure className="flex h-full flex-col justify-between">
                <blockquote className="font-display text-2xl font-medium italic leading-relaxed text-[#1A1714] sm:text-[26px]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex flex-col gap-1 border-t border-[rgba(184,142,40,0.2)] pt-4">
                  <span className="text-sm font-semibold text-[#1A1714]">
                    {item.author}
                  </span>
                  <span className="text-xs text-[#5C554B]">
                    {item.role} • {item.eventType}
                  </span>
                </figcaption>
              </figure>
            </LuxuryReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
