import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SERVICE_VERTICALS } from '@/data/omegaContent'
import { LuxuryReveal } from '@/components/MotionPrimitives'
import { SafeImage } from '@/components/ui/safe-image'

export function ServicesGrid() {
  return (
    <section
      id="services"
      className="bg-[#FAF7F2] py-16 text-[#1A1714] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 border-b border-[rgba(184,142,40,0.28)] pb-8 md:flex-row md:items-end md:pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#9D761B]">
              FULL-SPECTRUM PRODUCTION
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#1A1714]">
              Six Verticals. One Production Standard.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C554B] sm:text-base">
              Commission Omega Event Management for turnkey celebrations across Asansol, Durgapur, and Kolkata — or book one specialist desk for wedding design, DJ nights, corporate AV, concerts, or destination builds.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-[#9D761B] transition-colors hover:text-[#1A1714] md:self-auto"
          >
            Explore full production specs
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_VERTICALS.map((service, idx) => (
            <LuxuryReveal key={service.id} delay={(idx % 3) * 0.05} className="flex min-w-0">
              <article className="group flex min-w-0 flex-1 flex-col overflow-hidden rounded-sm border border-[rgba(184,142,40,0.24)] bg-[#FFFFFF] shadow-[0_8px_30px_rgba(26,23,20,0.05)] transition-shadow duration-300 hover:border-[rgba(184,142,40,0.58)] hover:shadow-[0_14px_40px_rgba(26,23,20,0.09)]">
                <Link
                  to={`/services#${service.id}`}
                  className="block overflow-hidden focus-visible:outline-[#B88E28]"
                >
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    containerClassName="aspect-[4/3] w-full"
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackLabel={service.title}
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#9D761B]">
                      {service.index} / {service.categoryTag}
                    </span>
                    <span className="shrink-0 text-xs text-[#5C554B]">
                      {service.shortLeadTime}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#1A1714]">
                    <Link
                      to={`/services#${service.id}`}
                      className="transition-colors hover:text-[#9D761B]"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5C554B]">
                    {service.shortDescription}
                  </p>

                  <div className="mt-5 flex min-w-0 items-center justify-between gap-3 border-t border-[rgba(184,142,40,0.18)] pt-4">
                    <span className="min-w-0 truncate text-xs text-[#5C554B]">
                      {service.idealFor}
                    </span>
                    <Link
                      to={`/services#${service.id}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold tracking-wide text-[#9D761B] transition-colors hover:text-[#1A1714]"
                      aria-label={`View details for ${service.title}`}
                    >
                      Details
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </LuxuryReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
