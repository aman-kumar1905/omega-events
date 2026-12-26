import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { BRAND } from '@/data/omegaContent'
import { BrandLogo } from '@/components/BrandLogo'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Estimator', to: '/#estimator' },
  { label: 'Contact', to: '/contact' },
] as const

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname, location.hash])

  const handleEstimatorClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setMobileOpen(false)
    if (location.pathname === '/') {
      const target = document.getElementById('estimator')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    navigate('/#estimator')
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b transition-colors duration-200',
        scrolled || mobileOpen
          ? 'border-[rgba(212,175,55,0.2)] bg-[#0B0B0E]/92 backdrop-blur-md'
          : 'border-transparent bg-[#0B0B0E]/70 backdrop-blur-sm',
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Monogram & Wordmark */}
        <Link
          to="/"
          className="group inline-flex items-center focus-visible:outline-[#D4AF37]"
          aria-label="Omega — Event Management Co. — Home"
        >
          <BrandLogo variant="navbar" />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) =>
            item.to === '/#estimator' ? (
              <a
                key={item.label}
                href="/#estimator"
                onClick={handleEstimatorClick}
                className={cn(
                  'relative py-1 text-sm font-medium transition-colors',
                  location.hash === '#estimator' && location.pathname === '/'
                    ? 'text-[#D4AF37]'
                    : 'text-[#B3AEA4] hover:text-[#F7F3EB]',
                )}
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-1 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-[#D4AF37] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#D4AF37]'
                      : 'text-[#B3AEA4] hover:text-[#F7F3EB]',
                  )
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Button asChild size="default">
            <Link to="/contact#inquiry">Book Consultation</Link>
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex size-11 items-center justify-center rounded-sm border border-[rgba(212,175,55,0.28)] bg-[#141419] text-[#F7F3EB] transition-colors hover:border-[#D4AF37] md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="border-t border-[rgba(212,175,55,0.18)] bg-[#0B0B0E] px-5 pb-6 pt-4 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((item) =>
              item.to === '/#estimator' ? (
                <a
                  key={item.label}
                  href="/#estimator"
                  onClick={handleEstimatorClick}
                  className="border-b border-[rgba(212,175,55,0.12)] py-4 font-display text-2xl font-medium text-[#F7F3EB] hover:text-[#D4AF37]"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'border-b border-[rgba(212,175,55,0.12)] py-4 font-display text-2xl font-medium',
                      isActive ? 'text-[#D4AF37]' : 'text-[#F7F3EB] hover:text-[#D4AF37]',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <Button asChild size="lg" className="w-full">
              <Link to="/contact#inquiry">Book Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full">
              <a href={BRAND.phoneHref}>
                <Phone data-icon="inline-start" />
                {BRAND.phoneDisplay}
              </a>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
