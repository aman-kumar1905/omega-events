import { PROCESS_STEPS } from '@/data/omegaContent'
import { LuxuryReveal } from '@/components/MotionPrimitives'

export function ProcessSection() {
  return (
    <section className="border-t border-[rgba(212,175,55,0.16)] bg-[#141419] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <LuxuryReveal className="max-w-2xl">
          <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] text-[#F7F3EB]">
            How We Run Every Event From Brief to Encore
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B3AEA4]">
            A disciplined four-stage production workflow built to keep venues, vendors, AV engineers, and artists aligned on one clock.
          </p>
        </LuxuryReveal>

        <ol className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <li key={item.step}>
              <LuxuryReveal
                delay={idx * 0.06}
                className="flex h-full flex-col border-t border-[rgba(212,175,55,0.34)] pt-6"
              >
                <span className="font-display text-4xl font-semibold leading-none text-[#D4AF37]">
                  {item.step}
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold leading-snug text-[#F7F3EB]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B3AEA4]">
                  {item.description}
                </p>
              </LuxuryReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
