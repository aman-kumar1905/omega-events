import { Star } from 'lucide-react'
import { BRAND, TESTIMONIALS } from '@/data/omegaContent'
import { LuxuryReveal } from '@/components/MotionPrimitives'

export function TestimonialsSection() {
  return (
    <section className="border-t border-[rgba(212,175,55,0.16)] bg-[#0B0B0E] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[rgba(212,175,55,0.18)] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] text-[#F7F3EB]">
              Trusted Across Asansol Since 2013
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#B3AEA4]">
            <div className="flex items-center text-[#D4AF37]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((index) => (
                <Star key={index} className="size-4 fill-current" />
              ))}
            </div>
            <span>
              <strong className="font-semibold text-[#F7F3EB]">{BRAND.rating}★</strong> from {BRAND.reviewCount} reviews
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-0">
          {TESTIMONIALS.map((item, idx) => (
            <LuxuryReveal
              key={item.author}
              delay={idx * 0.08}
              className={
                idx > 0
                  ? 'flex flex-col justify-between border-t border-[rgba(212,175,55,0.18)] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0'
                  : 'flex flex-col justify-between lg:pr-10'
              }
            >
              <figure className="flex h-full flex-col justify-between">
                <blockquote className="font-display text-2xl font-medium italic leading-relaxed text-[#F7F3EB] sm:text-[26px]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-7 flex flex-col gap-1 border-t border-[rgba(212,175,55,0.14)] pt-4">
                  <span className="text-sm font-semibold text-[#F7F3EB]">
                    {item.author}
                  </span>
                  <span className="text-xs text-[#B3AEA4]">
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
