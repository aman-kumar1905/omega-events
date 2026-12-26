import { MessageCircle, Phone } from 'lucide-react'
import { BRAND, DEFAULT_WHATSAPP_URL } from '@/data/omegaContent'

export function MobileStickyBar() {
  return (
    <aside
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(212,175,55,0.28)] bg-[#0B0B0E]/96 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div className="flex min-h-[44px] items-stretch gap-2.5">
        <a
          href={BRAND.phoneHref}
          className="flex w-[48%] items-center justify-center gap-2 rounded-sm border border-[rgba(212,175,55,0.38)] bg-[#141419] px-3 py-3 text-sm font-semibold text-[#F7F3EB] transition-colors active:bg-[#1C1C24]"
        >
          <Phone className="size-4 text-[#D4AF37]" />
          <span>Call Now</span>
        </a>

        <a
          href={DEFAULT_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-[52%] items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-3 py-3 text-sm font-semibold text-[#0B0B0E] transition-colors active:bg-[#E5C558]"
        >
          <MessageCircle className="size-4" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </aside>
  )
}
