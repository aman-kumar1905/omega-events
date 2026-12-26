import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  CheckCircle2,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { BRAND } from '@/data/omegaContent'
import { LUXURY_EASE } from '@/lib/motion'
import {
  buildWhatsAppUrl,
  isValidIndianMobile,
  normalizeIndianPhone,
} from '@/lib/utils'

interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
  isSummary?: boolean
}

interface QualificationDraft {
  event_type: string
  event_date: string
  city: string
  guest_count: string
  budget: string
  phone: string
}

const QUICK_REPLY_CHIPS = [
  'Plan a Wedding',
  'Corporate Event Quote',
  'Book Celebrity / DJ',
  'Check Date Availability',
] as const

const EMPTY_DRAFT: QualificationDraft = {
  event_type: '',
  event_date: '',
  city: '',
  guest_count: '',
  budget: '',
  phone: '',
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Welcome to Omega Event Management, Asansol. I can help you scope a wedding, corporate gala, live concert, or celebrity night and check date availability. How can we start?',
}

const API_BASE_URL = ((import.meta.env.VITE_API_BASE_URL as string | undefined) || '')
  .trim()
  .replace(/\/+$/, '')

function inferEventType(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes('wedding') || lower.includes('mandap') || lower.includes('sangeet') || lower.includes('reception')) {
    return 'Luxury Wedding'
  }
  if (lower.includes('corporate') || lower.includes('conference') || lower.includes('gala') || lower.includes('dealer') || lower.includes('award')) {
    return 'Corporate Event'
  }
  if (lower.includes('celebrity') || lower.includes('artist') || lower.includes('singer') || lower.includes('bollywood') || lower.includes('anchor')) {
    return 'Celebrity / Artist Booking'
  }
  if (lower.includes('concert') || lower.includes('dj') || lower.includes('music') || lower.includes('live')) {
    return 'Live Concert / DJ Night'
  }
  return ''
}

function inferCity(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes('asansol')) return 'Asansol'
  if (lower.includes('durgapur')) return 'Durgapur'
  if (lower.includes('raniganj')) return 'Raniganj'
  if (lower.includes('burnpur')) return 'Burnpur'
  if (lower.includes('dhanbad')) return 'Dhanbad'
  if (lower.includes('kolkata')) return 'Kolkata'
  return ''
}

function nextDemoStep(
  draft: QualificationDraft,
  userMessage: string,
): { updatedDraft: QualificationDraft; reply: string; qualified: boolean } {
  const trimmed = userMessage.trim()
  const updated: QualificationDraft = { ...draft }

  // Opportunity to extract inline signals from any message
  if (!updated.event_type) {
    const matched = inferEventType(trimmed)
    if (matched) updated.event_type = matched
  }
  if (!updated.city) {
    const matchedCity = inferCity(trimmed)
    if (matchedCity) updated.city = matchedCity
  }

  // Slot-filling progression matching the previous unanswered field
  if (!updated.event_type) {
    updated.event_type = trimmed
    return {
      updatedDraft: updated,
      reply: `Great — I have noted **${trimmed}**. Which tentative date or month are you planning for? (Peak Nov–Feb dates fill 3–6 months early.)`,
      qualified: false,
    }
  }

  if (!updated.event_date) {
    if (trimmed.toLowerCase().includes('check date availability')) {
      return {
        updatedDraft: updated,
        reply: 'Happy to check our production calendar. What tentative date or month are you looking at?',
        qualified: false,
      }
    }
    if (draft.event_type && inferEventType(trimmed) === draft.event_type && trimmed.length < 28) {
      return {
        updatedDraft: updated,
        reply: `Understood — we produce turnkey ${updated.event_type.toLowerCase()} setups across Asansol & Durgapur. Which tentative date or month are you targeting?`,
        qualified: false,
      }
    }
    updated.event_date = trimmed
    return {
      updatedDraft: updated,
      reply: `Got it — ${trimmed}. Which city or venue area is this in (e.g., Asansol, Durgapur, Raniganj, Burnpur, Dhanbad, or Kolkata)?`,
      qualified: false,
    }
  }

  if (!updated.city) {
    updated.city = trimmed
    return {
      updatedDraft: updated,
      reply: `Noted for ${updated.city}. Roughly how many guests are you expecting (e.g., 150, 400, 800+)?`,
      qualified: false,
    }
  }

  if (!updated.guest_count) {
    updated.guest_count = trimmed
    return {
      updatedDraft: updated,
      reply: `Perfect (${updated.guest_count} guests). Do you have an approximate production budget range in mind (e.g., ₹2L–₹5L, ₹6L–₹12L, ₹15L+, or "not decided yet")?`,
      qualified: false,
    }
  }

  if (!updated.budget) {
    updated.budget = trimmed
    return {
      updatedDraft: updated,
      reply: `Thank you. Last quick detail — please share your 10-digit WhatsApp / mobile number so our senior producer in Asansol can share availability and an itemized estimate.`,
      qualified: false,
    }
  }

  if (!updated.phone) {
    if (!isValidIndianMobile(trimmed)) {
      return {
        updatedDraft: updated,
        reply: 'Please enter a valid 10-digit Indian mobile number (for example, 96417 83404) so our producer can reach you on WhatsApp or phone.',
        qualified: false,
      }
    }
    updated.phone = `+91 ${normalizeIndianPhone(trimmed)}`
    return {
      updatedDraft: updated,
      reply: 'Your event brief is ready! Our senior producer will review venue logistics and reach out shortly. You can also send this summary straight to WhatsApp below.',
      qualified: true,
    }
  }

  return {
    updatedDraft: updated,
    reply: 'We already have your complete brief noted. Feel free to click the WhatsApp button below to connect immediately with our Asansol planning desk, or start a new brief anytime.',
    qualified: true,
  }
}

function getOrCreateSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem('omega_concierge_session')
    if (existing) return existing
    const next = `omega_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
    window.sessionStorage.setItem('omega_concierge_session', next)
    return next
  } catch {
    return `omega_${Date.now()}`
  }
}

export function OmegaConcierge() {
  const shouldReduce = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE])
  const [draft, setDraft] = useState<QualificationDraft>(EMPTY_DRAFT)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isQualified, setIsQualified] = useState(false)
  const [isDemoMode, setIsDemoMode] = useState(!API_BASE_URL)
  const [viewportStyle, setViewportStyle] = useState<{ height?: number; top?: number }>({})
  const scrollEndRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const sessionIdRef = useRef<string>('')

  useEffect(() => {
    sessionIdRef.current = getOrCreateSessionId()
  }, [])

  // Auto-scroll messages to bottom
  useEffect(() => {
    if (!isOpen) return
    scrollEndRef.current?.scrollIntoView({ behavior: shouldReduce ? 'auto' : 'smooth' })
  }, [messages, isTyping, isOpen, shouldReduce])

  // Escape key closes drawer
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  // Mobile visualViewport keyboard-aware height + body scroll lock (<640px)
  useEffect(() => {
    if (!isOpen) {
      setViewportStyle({})
      return undefined
    }

    const isMobileViewport = () => window.innerWidth < 640
    const prevOverflow = document.body.style.overflow
    if (isMobileViewport()) {
      document.body.style.overflow = 'hidden'
    }

    const updateViewport = () => {
      if (!isMobileViewport() || !window.visualViewport) {
        setViewportStyle({})
        return
      }
      setViewportStyle({
        height: window.visualViewport.height,
        top: window.visualViewport.offsetTop,
      })
    }

    updateViewport()
    window.visualViewport?.addEventListener('resize', updateViewport)
    window.visualViewport?.addEventListener('scroll', updateViewport)
    window.addEventListener('resize', updateViewport)

    return () => {
      document.body.style.overflow = prevOverflow
      window.visualViewport?.removeEventListener('resize', updateViewport)
      window.visualViewport?.removeEventListener('scroll', updateViewport)
      window.removeEventListener('resize', updateViewport)
    }
  }, [isOpen])

  const submitLeadToBackend = useCallback(async (lead: QualificationDraft) => {
    if (!API_BASE_URL) return
    try {
      await fetch(`${API_BASE_URL}/submit-lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: 'omega_events',
          source: 'ai_concierge',
          event_type: lead.event_type,
          event_date: lead.event_date,
          city: lead.city,
          guest_count: lead.guest_count,
          budget_range: lead.budget,
          phone: normalizeIndianPhone(lead.phone),
        }),
      })
    } catch {
      // Quietly fall back to WhatsApp summary card
    }
  }, [])

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim()
      if (!text || isTyping) return

      const userMsg: ChatMessage = {
        id: `u_${Date.now()}`,
        role: 'user',
        text,
      }
      setMessages((prev) => [...prev, userMsg])
      setInput('')
      setIsTyping(true)

      // Live API path when VITE_API_BASE_URL is configured
      if (API_BASE_URL) {
        const controller = new AbortController()
        const timer = window.setTimeout(() => controller.abort(), 5000)
        try {
          const response = await fetch(`${API_BASE_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              client_id: 'omega_events',
              session_id: sessionIdRef.current,
              message: text,
              history: messages.map((m) => ({ role: m.role, content: m.text })),
            }),
          })
          window.clearTimeout(timer)
          if (response.ok) {
            const data = (await response.json()) as {
              reply?: string
              qualified?: boolean
              lead?: Partial<QualificationDraft>
            }
            if (data.reply) {
              if (data.lead) {
                setDraft((prev) => ({ ...prev, ...data.lead }))
              }
              setMessages((prev) => [
                ...prev,
                {
                  id: `a_${Date.now()}`,
                  role: 'assistant',
                  text: data.reply as string,
                  isSummary: Boolean(data.qualified),
                },
              ])
              if (data.qualified) {
                setIsQualified(true)
              }
              setIsDemoMode(false)
              setIsTyping(false)
              return
            }
          }
        } catch {
          window.clearTimeout(timer)
          setIsDemoMode(true)
        }
      }

      // Seamless local Demo Mode fallback (zero console errors)
      window.setTimeout(() => {
        const { updatedDraft, reply, qualified } = nextDemoStep(draft, text)
        setDraft(updatedDraft)
        setMessages((prev) => [
          ...prev,
          {
            id: `a_${Date.now()}`,
            role: 'assistant',
            text: reply,
            isSummary: qualified,
          },
        ])
        if (qualified && !isQualified) {
          setIsQualified(true)
          void submitLeadToBackend(updatedDraft)
        }
        setIsTyping(false)
      }, 420)
    },
    [draft, isQualified, isTyping, messages, submitLeadToBackend],
  )

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    void sendMessage(input)
  }

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE])
    setDraft(EMPTY_DRAFT)
    setIsQualified(false)
    setInput('')
  }

  const whatsappBriefUrl = useMemo(() => {
    const lines = [
      'Hi Omega Events team, I qualified my event via the Omega Event Concierge:',
      `• Event Type: ${draft.event_type || 'Not specified'}`,
      `• Target Date: ${draft.event_date || 'Flexible'}`,
      `• City: ${draft.city || 'Asansol / Durgapur'}`,
      `• Guests: ${draft.guest_count || 'TBD'}`,
      `• Budget: ${draft.budget || 'Not decided yet'}`,
      `• Phone: ${draft.phone || 'Not shared'}`,
    ]
    return buildWhatsAppUrl(BRAND.whatsappDigits, lines.join('\n'))
  }, [draft])

  const showStarterChips = messages.length <= 1 && !isTyping

  return (
    <>
      {/* Floating Launcher (never overlaps mobile sticky Call/WhatsApp bar at bottom-0 z-40) */}
      <AnimatePresence>
        {!isOpen ? (
          <motion.button
            key="concierge-launcher"
            type="button"
            initial={shouldReduce ? false : { opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduce ? undefined : { opacity: 0, scale: 0.92, y: 8 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            onClick={() => {
              setIsOpen(true)
              window.setTimeout(() => inputRef.current?.focus(), 200)
            }}
            aria-label="Open Omega Event Concierge chat"
            className="fixed bottom-20 right-4 z-40 inline-flex h-12 items-center gap-2.5 rounded-sm border border-[#D4AF37]/60 bg-[#141419] px-4 text-sm font-medium text-[#F7F3EB] shadow-[0_12px_36px_rgba(0,0,0,0.65)] transition-colors hover:border-[#D4AF37] hover:bg-[#1C1C24] md:bottom-6 md:right-6 cursor-pointer"
          >
            <span className="inline-flex size-7 items-center justify-center rounded-sm bg-[#D4AF37] text-[#0B0B0E]">
              <Sparkles className="size-4" />
            </span>
            <span className="hidden sm:inline font-medium tracking-wide">
              Event Concierge
            </span>
            <span className="sm:hidden text-xs font-semibold tracking-wide">
              Concierge
            </span>
          </motion.button>
        ) : null}
      </AnimatePresence>

      {/* Chat Panel — Full-viewport drawer on <640px (z-[60]), docked luxury card on desktop */}
      <AnimatePresence>
        {isOpen ? (
          <motion.aside
            key="concierge-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Omega Event Concierge"
            initial={shouldReduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduce ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            style={
              viewportStyle.height
                ? { height: `${viewportStyle.height}px`, top: `${viewportStyle.top ?? 0}px` }
                : undefined
            }
            className="fixed inset-0 z-[60] flex flex-col overflow-hidden border border-[rgba(212,175,55,0.32)] bg-[#0B0B0E] text-[#F7F3EB] shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[580px] sm:max-h-[calc(100svh-3rem)] sm:w-[390px] sm:rounded-sm"
          >
            {/* Header */}
            <header className="flex shrink-0 items-center justify-between border-b border-[rgba(212,175,55,0.22)] bg-[#141419] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-sm border border-[rgba(212,175,55,0.45)] bg-[#0B0B0E] font-display text-xl font-semibold text-[#D4AF37]">
                  Ω
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="font-display text-lg font-semibold tracking-wide text-[#F7F3EB]">
                    Omega Event Concierge
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#B3AEA4]">
                    <span className="size-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
                    {isDemoMode ? 'Interactive Demo Mode • Instant Reply' : '24/7 Planning Desk'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Event Concierge"
                className="inline-flex size-9 items-center justify-center rounded-sm border border-[rgba(212,175,55,0.25)] text-[#B3AEA4] transition-colors hover:border-[#D4AF37] hover:text-[#F7F3EB] cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </header>

            {/* Message Feed */}
            <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user'
                return (
                  <div
                    key={msg.id}
                    className={isUser ? 'flex justify-end' : 'flex flex-col items-start gap-2.5'}
                  >
                    <div
                      className={
                        isUser
                          ? 'max-w-[85%] rounded-sm bg-[#D4AF37] px-3.5 py-2.5 text-sm font-medium leading-relaxed text-[#0B0B0E]'
                          : 'max-w-[90%] rounded-sm border border-[rgba(212,175,55,0.2)] bg-[#141419] px-3.5 py-2.5 text-sm leading-relaxed text-[#F7F3EB]'
                      }
                    >
                      {msg.text.replace(/\*\*/g, '')}
                    </div>

                    {msg.isSummary ? (
                      <div className="w-full rounded-sm border border-[#D4AF37]/40 bg-[#1C1C24] p-3.5 text-xs">
                        <div className="mb-2 flex items-center gap-2 font-semibold text-[#D4AF37]">
                          <CheckCircle2 className="size-4 shrink-0" />
                          <span>Brief Qualified</span>
                        </div>
                        <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
                          <div>
                            <dt className="text-[#B3AEA4]">Event</dt>
                            <dd className="text-[#F7F3EB]">{draft.event_type}</dd>
                          </div>
                          <div>
                            <dt className="text-[#B3AEA4]">Date</dt>
                            <dd className="text-[#F7F3EB]">{draft.event_date}</dd>
                          </div>
                          <div>
                            <dt className="text-[#B3AEA4]">City</dt>
                            <dd className="text-[#F7F3EB]">{draft.city}</dd>
                          </div>
                          <div>
                            <dt className="text-[#B3AEA4]">Guests</dt>
                            <dd className="text-[#F7F3EB]">{draft.guest_count}</dd>
                          </div>
                          <div>
                            <dt className="text-[#B3AEA4]">Budget</dt>
                            <dd className="text-[#F7F3EB]">{draft.budget}</dd>
                          </div>
                          <div>
                            <dt className="text-[#B3AEA4]">Phone</dt>
                            <dd className="text-[#F7F3EB]">{draft.phone}</dd>
                          </div>
                        </dl>
                        <div className="mt-3 flex gap-2">
                          <a
                            href={whatsappBriefUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#D4AF37] px-3 py-2 text-xs font-semibold text-[#0B0B0E] transition-colors hover:bg-[#E5C558]"
                          >
                            <MessageCircle className="size-3.5" />
                            Send on WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="rounded-sm border border-[rgba(212,175,55,0.3)] px-3 py-2 text-xs text-[#F7F3EB] hover:border-[#D4AF37] cursor-pointer"
                          >
                            New Brief
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )
              })}

              {showStarterChips ? (
                <div className="mt-1 flex flex-wrap gap-2">
                  {QUICK_REPLY_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => void sendMessage(chip)}
                      className="rounded-sm border border-[rgba(212,175,55,0.34)] bg-[#141419] px-3 py-2 text-xs font-medium text-[#F7F3EB] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/12 cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              ) : null}

              {isTyping ? (
                <div
                  aria-live="polite"
                  className="inline-flex w-fit items-center gap-1.5 rounded-sm border border-[rgba(212,175,55,0.18)] bg-[#141419] px-3.5 py-2.5 text-xs text-[#B3AEA4]"
                >
                  <span className="size-1.5 animate-pulse rounded-full bg-[#D4AF37]" />
                  <span>Preparing reply…</span>
                </div>
              ) : null}

              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleFormSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-[rgba(212,175,55,0.2)] bg-[#141419] px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tell us about your event..."
                aria-label="Message Omega Event Concierge"
                className="h-11 flex-1 rounded-sm border border-[rgba(247,243,235,0.16)] bg-[#0B0B0E] px-3.5 text-sm text-[#F7F3EB] placeholder:text-[#7E7A72] focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm bg-[#D4AF37] text-[#0B0B0E] transition-colors hover:bg-[#E5C558] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
              >
                <Send className="size-4" />
              </button>
            </form>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  )
}
