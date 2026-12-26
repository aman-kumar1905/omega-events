import { MessageCircle, Phone } from 'lucide-react'
import { BRAND, DEFAULT_WHATSAPP_URL } from '@/data/omegaContent'

export function MobileStickyBar() {
  return (
    <aside
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(184,142,40,0.34)] bg-[#FAF7F2]/96 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(26,23,20,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="flex min-h-[44px] items-stretch gap-2.5">
        <a
          href={BRAND.phoneHref}
          className="flex w-[48%] items-center justify-center gap-2 rounded-sm border border-[rgba(184,142,40,0.45)] bg-[#FFFFFF] px-3 py-2.5 text-sm font-semibold text-[#1A1714] transition-colors active:bg-[#F2ECE1]"
        >
          <Phone className="size-4 text-[#9D761B]" />
          <span>Call Now</span>
        </a>

        <a
          href={DEFAULT_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-[52%] items-center justify-center gap-2 rounded-sm bg-[#16151C] px-3 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors active:bg-[#211F2A]"
        >
          <MessageCircle className="size-4 text-[#D4AF37]" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </aside>
  )
}
