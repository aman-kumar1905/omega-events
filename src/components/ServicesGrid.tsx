import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SERVICE_VERTICALS } from '@/data/omegaContent'
import { LuxuryReveal } from '@/components/MotionPrimitives'
import { SafeImage } from '@/components/ui/safe-image'

export function ServicesGrid() {
  return (
    <section
      id="services"
      className="border-t border-[rgba(212,175,55,0.14)] bg-[#0B0B0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(212,175,55,0.18)] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] text-[#F7F3EB]">
              Six Verticals. One Production Standard.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B3AEA4]">
              Commission Omega Event Management for turnkey production across Asansol, Durgapur, and Kolkata — or bring in one specialist desk for wedding design, DJ nights, corporate AV, concerts, or destination builds.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-medium text-[#D4AF37] transition-colors hover:text-[#E5C558] md:self-auto"
          >
            Explore full production specs
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_VERTICALS.map((service, idx) => (
            <LuxuryReveal key={service.id} delay={(idx % 3) * 0.06} className="flex min-w-0">
              <article className="group flex min-w-0 flex-1 flex-col border-b border-[rgba(212,175,55,0.18)] pb-7 transition-colors hover:border-[#D4AF37]">
              <Link
                to={`/services#${service.id}`}
                className="relative block overflow-hidden rounded-sm border border-[rgba(212,175,55,0.18)] focus-visible:outline-[#D4AF37]"
              >
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  containerClassName="aspect-[4/3] w-full"
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel={service.title}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,14,0.08)_0%,rgba(11,11,14,0.05)_48%,rgba(11,11,14,0.68)_100%)]"
                />
              </Link>

              <div className="mt-6 flex min-w-0 flex-1 flex-col">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs font-medium tracking-[0.16em] text-[#D4AF37]">
                    {service.index} / {service.categoryTag}
                  </span>
                  <span className="text-xs text-[#B3AEA4]">
                    {service.shortLeadTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-[#F7F3EB]">
                  <Link
                    to={`/services#${service.id}`}
                    className="transition-colors hover:text-[#E5C558]"
                  >
                    {service.title}
                  </Link>
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B3AEA4]">
                  {service.shortDescription}
                </p>

                <div className="mt-5 flex min-w-0 items-center justify-between gap-3 pt-1">
                  <span className="min-w-0 truncate text-xs text-[#B3AEA4]">
                    {service.idealFor}
                  </span>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold tracking-wide text-[#D4AF37] transition-colors hover:text-[#E5C558]"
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
