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

  const isHomeHeroTop = location.pathname === '/' && !scrolled && !mobileOpen
  const useLightBar = !isHomeHeroTop

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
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
        'sticky top-0 z-40 w-full border-b transition-colors duration-250',
        useLightBar
          ? 'border-[rgba(184,142,40,0.24)] bg-[#FAF7F2]/95 text-[#1A1714] backdrop-blur-md shadow-[0_2px_16px_rgba(26,23,20,0.04)]'
          : 'border-[rgba(212,175,55,0.2)] bg-[#16151C] text-[#FAF7F2]',
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          className="inline-flex items-center focus-visible:outline-[#B88E28]"
          aria-label="Omega — Event Management Co. — Home"
        >
          <BrandLogo variant="navbar" tone={useLightBar ? 'light' : 'dark'} />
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
                  useLightBar
                    ? 'text-[#5C554B] hover:text-[#1A1714]'
                    : 'text-[#E3DDD2] hover:text-[#D4AF37]',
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
                    useLightBar
                      ? isActive
                        ? 'text-[#9D761B] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#B88E28]'
                        : 'text-[#5C554B] hover:text-[#1A1714]'
                      : isActive
                        ? 'text-[#D4AF37] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#D4AF37]'
                        : 'text-[#E3DDD2] hover:text-[#FAF7F2]',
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
          <Button asChild size="default" variant={useLightBar ? 'dark' : 'default'}>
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
          className={cn(
            'inline-flex size-11 items-center justify-center rounded-sm border transition-colors md:hidden cursor-pointer',
            useLightBar
              ? 'border-[rgba(184,142,40,0.42)] bg-[#FFFFFF] text-[#1A1714]'
              : 'border-[rgba(212,175,55,0.4)] bg-[#211F2A]/80 text-[#FAF7F2]',
          )}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="border-t border-[rgba(184,142,40,0.22)] bg-[#FAF7F2] px-5 pb-6 pt-3 text-[#1A1714] md:hidden"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((item) =>
              item.to === '/#estimator' ? (
                <a
                  key={item.label}
                  href="/#estimator"
                  onClick={handleEstimatorClick}
                  className="border-b border-[rgba(184,142,40,0.18)] py-4 font-display text-2xl font-semibold text-[#1A1714] hover:text-[#9D761B]"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'border-b border-[rgba(184,142,40,0.18)] py-4 font-display text-2xl font-semibold',
                      isActive ? 'text-[#9D761B]' : 'text-[#1A1714] hover:text-[#9D761B]',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <Button asChild size="lg" variant="dark" className="w-full">
              <Link to="/contact#inquiry">Book Consultation</Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg" className="w-full">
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
