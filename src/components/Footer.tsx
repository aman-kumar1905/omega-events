import { Link } from 'react-router-dom'
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BRAND, DEFAULT_WHATSAPP_URL } from '@/data/omegaContent'
import { BrandLogo } from '@/components/BrandLogo'
import { Separator } from '@/components/ui/separator'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[rgba(212,175,55,0.22)] bg-[#121117] pb-28 pt-14 text-[#FAF7F2] sm:pt-16 md:pb-12 md:pr-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center" aria-label="Omega — Event Management Co. — Home">
              <BrandLogo variant="footer" tone="dark" />
            </Link>
            <p className="mt-3 text-[11px] font-medium tracking-[0.16em] text-[#C6BFB3]">
              ASANSOL • SINCE {BRAND.foundedYear} • {BRAND.rating}★ ({BRAND.reviewCount} REVIEWS)
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C6BFB3]">
              {BRAND.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {BRAND.serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-sm border border-[rgba(212,175,55,0.22)] bg-[#211F2A] px-2.5 py-1 text-xs text-[#E5DFD4]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[#FAF7F2]">
              Navigation
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-[#C6BFB3]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#D4AF37]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#D4AF37]">
                  Services &amp; Verticals
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="transition-colors hover:text-[#D4AF37]">
                  Event Portfolio
                </Link>
              </li>
              <li>
                <Link to="/#estimator" className="transition-colors hover:text-[#D4AF37]">
                  60-Second Budget Estimator
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#D4AF37]">
                  Contact &amp; Booking
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-lg font-semibold text-[#FAF7F2]">
              Asansol Studio
            </h3>
            <ul className="mt-4 flex flex-col gap-4 text-sm text-[#C6BFB3]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#D4AF37]" />
                <span>
                  {BRAND.addressLine1}
                  <br />
                  {BRAND.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={BRAND.phoneHref}
                  className="font-medium text-[#FAF7F2] transition-colors hover:text-[#D4AF37]"
                >
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="size-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#D4AF37]"
                >
                  Chat with our planning desk
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-[#D4AF37]" />
                <span>{BRAND.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-[rgba(212,175,55,0.2)]" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-[#C6BFB3] sm:flex-row sm:items-center">
          <p>© {year} {BRAND.name}. All rights reserved.</p>
          <p>Demo preview — select editorial photography staged for final client media swap.</p>
        </div>
      </div>
    </footer>
  )
}
