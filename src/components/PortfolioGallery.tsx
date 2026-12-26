import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MapPin, MessageCircle, Users } from 'lucide-react'
import { LUXURY_EASE, LUXURY_SPRING } from '@/lib/motion'
import {
  BRAND,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '@/data/omegaContent'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { SafeImage } from '@/components/ui/safe-image'
import { buildWhatsAppUrl, cn } from '@/lib/utils'

interface PortfolioGalleryProps {
  limit?: number
  showViewAllLink?: boolean
  heading?: string
  subheading?: string
}

export function PortfolioGallery({
  limit,
  showViewAllLink = false,
  heading = 'Signature Showcase',
  subheading = 'Selected weddings, private DJ nights, corporate launches, and concert productions across Asansol, Durgapur, Kolkata, and Shantiniketan.',
}: PortfolioGalleryProps) {
  const shouldReduce = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All')
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)

  const filteredItems = useMemo(() => {
    const base =
      activeCategory === 'All'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory)
    return typeof limit === 'number' ? base.slice(0, limit) : base
  }, [activeCategory, limit])

  const selectedWhatsAppUrl = useMemo(() => {
    if (!selectedItem) return ''
    return buildWhatsAppUrl(
      BRAND.whatsappDigits,
      `Hi Omega Events team, I saw "${selectedItem.title}" (${selectedItem.category}, ${selectedItem.location}) on your website and would like to plan a similar event.`,
    )
  }, [selectedItem])

  return (
    <section
      id="portfolio"
      className="bg-[#FAF7F2] py-16 text-[#1A1714] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(184,142,40,0.28)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#9D761B]">
              CURATED GALLERY
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#1A1714]">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C554B] sm:text-base">
              {subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'relative min-h-[40px] whitespace-nowrap rounded-sm border px-3.5 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer',
                    active
                      ? 'border-[#16151C] text-[#FAF7F2] font-semibold'
                      : 'border-[rgba(184,142,40,0.3)] bg-[#FFFFFF] text-[#5C554B] hover:border-[#B88E28] hover:text-[#1A1714]',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="portfolio-filter-active"
                      transition={shouldReduce ? { duration: 0.01 } : LUXURY_SPRING}
                      className="absolute inset-0 rounded-[1px] bg-[#16151C]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Gallery Grid — museum-style crisp alabaster frames so real photo colors shine */}
        <motion.div
          layout={!shouldReduce}
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout={!shouldReduce}
                initial={shouldReduce ? false : { opacity: 0, scale: 0.97, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: shouldReduce ? 0.01 : 0.28, ease: LUXURY_EASE }}
                className="group flex min-w-0 flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="flex flex-1 flex-col overflow-hidden rounded-sm border border-[rgba(184,142,40,0.22)] bg-[#FFFFFF] text-left shadow-[0_8px_28px_rgba(26,23,20,0.04)] transition-shadow duration-300 hover:border-[rgba(184,142,40,0.55)] hover:shadow-[0_14px_38px_rgba(26,23,20,0.09)] cursor-pointer focus-visible:outline-[#B88E28]"
                  aria-label={`Inspect ${item.title} (${item.category})`}
                >
                  <div className="relative w-full overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      containerClassName="aspect-[4/3] w-full"
                      className="transition-transform duration-500 group-hover:scale-[1.04]"
                      fallbackLabel={item.title}
                    />
                    <span className="absolute left-3 top-3">
                      <Badge variant="solid">{item.category}</Badge>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5C554B]">
                      <span className="inline-flex items-center gap-1 font-medium text-[#1A1714]">
                        <MapPin className="size-3.5 text-[#9D761B]" />
                        {item.location}
                      </span>
                      <span>
                        {item.scale} • {item.year}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#1A1714] transition-colors group-hover:text-[#9D761B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C554B]">
                      {item.summary}
                    </p>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {showViewAllLink ? (
          <div className="mt-10 flex justify-start">
            <Button asChild variant="outlineLight" size="lg">
              <Link to="/portfolio">
                View Full Event Archive
                <ArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        ) : null}
      </div>

      {/* Lightbox Modal — crisp warm alabaster card */}
      <Dialog
        open={selectedItem !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null)
        }}
      >
        <DialogContent className="max-w-4xl border-[rgba(184,142,40,0.38)] bg-[#FAF7F2] p-0 text-[#1A1714]">
          {selectedItem ? (
            <div className="flex flex-col overflow-hidden">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                loading="eager"
                containerClassName="aspect-[16/9] w-full"
                fallbackLabel={selectedItem.title}
              />
              <div className="p-6 sm:p-8">
                <DialogHeader>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge>{selectedItem.category}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-[#5C554B]">
                      <MapPin className="size-3.5 text-[#9D761B]" />
                      {selectedItem.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#5C554B]">
                      <Users className="size-3.5 text-[#9D761B]" />
                      {selectedItem.scale}
                    </span>
                    <span className="text-xs text-[#5C554B]">{selectedItem.year}</span>
                  </div>
                  <DialogTitle className="mt-3 text-3xl text-[#1A1714] sm:text-4xl">
                    {selectedItem.title}
                  </DialogTitle>
                  <DialogDescription className="mt-2 text-base text-[#5C554B]">
                    {selectedItem.summary}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-wide text-[#9D761B]">
                    PRODUCTION SCOPE
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedItem.scope.map((line) => (
                      <span
                        key={line}
                        className="rounded-sm border border-[rgba(184,142,40,0.3)] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1A1714]"
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#5C554B]">
                    {selectedItem.demoAssetNote}
                  </p>
                  <Button asChild size="default" variant="dark" className="shrink-0">
                    <a
                      href={selectedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle data-icon="inline-start" />
                      Plan a Similar Event
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}
