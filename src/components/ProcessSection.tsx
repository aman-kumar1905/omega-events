import { PROCESS_STEPS } from '@/data/omegaContent'
import { LuxuryReveal } from '@/components/MotionPrimitives'

export function ProcessSection() {
  return (
    <section className="border-y border-[rgba(184,142,40,0.22)] bg-[#F2ECE1] py-16 text-[#1A1714] sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <LuxuryReveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#9D761B]">
            OUR PRODUCTION WORKFLOW
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#1A1714]">
            How We Run Every Event From Brief to Encore
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C554B] sm:text-base">
            A disciplined four-stage production workflow built to keep venues, vendors, AV engineers, and artists aligned on one clock.
          </p>
        </LuxuryReveal>

        <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <li key={item.step}>
              <LuxuryReveal
                delay={idx * 0.05}
                className="flex h-full flex-col border-t-2 border-[#B88E28] pt-5"
              >
                <span className="font-display text-4xl font-semibold leading-none text-[#9D761B]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-[#1A1714]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C554B]">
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
