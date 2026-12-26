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
import { useConcierge } from '@/context/useConcierge'
import { LUXURY_EASE } from '@/lib/motion'
import {
  buildWhatsAppUrl,
  isValidIndianMobile,
  normalizeIndianPhone,
} from '@/lib/utils'

interface EstimateSnapshotCard {
  eventType: string
  guestCount: string
  city: string
  eventDate: string
  estimateRange: string
}

interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
  isSummary?: boolean
  estimateCard?: EstimateSnapshotCard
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
  'Wedding / Sangeet Quote',
  'DJ & Private Party',
  'Corporate / Dealer Meet',
  'Concert / Celebrity Booking',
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
  text: 'Welcome to Omega Event Management (Asansol • Durgapur • Kolkata). Pick a category below or share your event details to check availability and planning ranges.',
}

const API_BASE_URL = ((import.meta.env.VITE_API_BASE_URL as string | undefined) || '')
  .trim()
  .replace(/\/+$/, '')

function inferEventType(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes('wedding') || lower.includes('sangeet') || lower.includes('mandap') || lower.includes('haldi') || lower.includes('mehendi')) {
    return 'Luxury Wedding / Sangeet'
  }
  if (lower.includes('dj') || lower.includes('cocktail') || lower.includes('private party') || lower.includes('nye') || lower.includes('birthday') || lower.includes('anniversary')) {
    return 'DJ Night / Private Party'
  }
  if (lower.includes('corporate') || lower.includes('dealer') || lower.includes('conference') || lower.includes('gala') || lower.includes('launch') || lower.includes('award')) {
    return 'Corporate Gala / Dealer Meet'
  }
  if (lower.includes('destination') || lower.includes('shantiniketan') || lower.includes('activation') || lower.includes('exhibition') || lower.includes('mall')) {
    return 'Destination / Brand Event'
  }
  if (lower.includes('celebrity') || lower.includes('artist') || lower.includes('singer') || lower.includes('band') || lower.includes('bollywood')) {
    return 'Celebrity / Artist Show'
  }
  if (lower.includes('concert') || lower.includes('puja') || lower.includes('college') || lower.includes('fest') || lower.includes('cultural')) {
    return 'Live Concert / College Fest'
  }
  return ''
}

function inferCity(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes('asansol')) return 'Asansol'
  if (lower.includes('durgapur')) return 'Durgapur'
  if (lower.includes('kolkata')) return 'Kolkata'
  if (lower.includes('shantiniketan')) return 'Shantiniketan'
  if (lower.includes('raniganj')) return 'Raniganj'
  if (lower.includes('burnpur')) return 'Burnpur'
  if (lower.includes('dhanbad')) return 'Dhanbad'
  return ''
}

function getCategoryPrompt(eventType: string): string {
  if (eventType.includes('Wedding')) {
    return 'Our wedding desk handles Haldi, Mehendi, Sangeet, mandaps, receptions, and open-ground builds. Which tentative date or month are you targeting?'
  }
  if (eventType.includes('DJ')) {
    return 'We build custom DJ consoles, lounge bars, and golden kinetic beam rigs for after-parties, NYE nights, and private celebrations. Which date or month are you planning for?'
  }
  if (eventType.includes('Corporate')) {
    return 'We run dealer meets, award nights, and product launches with P2/P3 LED walls and redundant AV. What target date or month should we check?'
  }
  if (eventType.includes('Destination')) {
    return 'We coordinate outstation resort weddings (Shantiniketan, Kolkata) and exhibition/mall activations end-to-end. Which tentative date or month works best?'
  }
  return 'Our concert and artist desk handles line-array sound, truss lighting, Durga/Kali Puja nights, college fests, and celebrity riders. Which date or month are you targeting?'
}

function nextDemoStep(
  draft: QualificationDraft,
  userMessage: string,
): { updatedDraft: QualificationDraft; reply: string; qualified: boolean } {
  const trimmed = userMessage.trim()
  const updated: QualificationDraft = { ...draft }

  if (!updated.event_type) {
    const matched = inferEventType(trimmed)
    if (matched) updated.event_type = matched
  }
  if (!updated.city) {
    const matchedCity = inferCity(trimmed)
    if (matchedCity) updated.city = matchedCity
  }

  if (!updated.event_type) {
    updated.event_type = trimmed
    return {
      updatedDraft: updated,
      reply: `Great — I have noted ${trimmed}. Which tentative date or month are you planning for?`,
      qualified: false,
    }
  }

  if (!updated.event_date) {
    if (draft.event_type === '' && inferEventType(trimmed)) {
      return {
        updatedDraft: updated,
        reply: getCategoryPrompt(updated.event_type),
        qualified: false,
      }
    }
    updated.event_date = trimmed
    return {
      updatedDraft: updated,
      reply: `Got it — ${trimmed}. Which city or venue region is this in (Asansol, Durgapur, Kolkata, Raniganj / Burnpur, Dhanbad, or elsewhere in West Bengal)?`,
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
      reply: `Perfect (${updated.guest_count} guests). What production budget range do you have in mind (e.g., ₹2L–₹5L, ₹6L–₹12L, ₹15L+, or "not decided yet")?`,
      qualified: false,
    }
  }

  if (!updated.budget) {
    updated.budget = trimmed
    return {
      updatedDraft: updated,
      reply: 'Thank you. Last quick detail — please share your 10-digit WhatsApp / mobile number so our senior producer can confirm availability and prepare an itemized quote.',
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
    reply: 'We already have your complete brief noted. Click Send on WhatsApp below to connect directly with our planning desk, or start a new brief anytime.',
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
  const { isOpen, setIsOpen, pendingHandoff, consumeHandoff } = useConcierge()
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE])
  const [draft, setDraft] = useState<QualificationDraft>(EMPTY_DRAFT)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isQualified, setIsQualified] = useState(false)
  const [viewportStyle, setViewportStyle] = useState<{ height?: number; top?: number }>({})
  const scrollEndRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const sessionIdRef = useRef<string>('')
  const lastHandoffIdRef = useRef<number | null>(null)

  useEffect(() => {
    sessionIdRef.current = getOrCreateSessionId()
  }, [])

  // Refined Estimator -> Concierge handoff: compact Estimate Summary Card (no echoing yellow text wall!)
  useEffect(() => {
    if (!pendingHandoff || lastHandoffIdRef.current === pendingHandoff.id) return
    lastHandoffIdRef.current = pendingHandoff.id

    const prefilledDraft: QualificationDraft = {
      event_type: pendingHandoff.eventType,
      event_date: pendingHandoff.eventDate,
      city: pendingHandoff.city,
      guest_count: pendingHandoff.guestCount,
      budget: pendingHandoff.estimateRange,
      phone: '',
    }

    const followUp = pendingHandoff.eventDate
      ? 'Got your estimate details above. Share your 10-digit WhatsApp / mobile number and our senior producer will confirm availability and send an itemized proposal.'
      : 'Got your estimate details above. Which tentative date or month are you targeting?'

    setDraft(prefilledDraft)
    setIsQualified(false)
    setMessages((prev) => [
      ...prev,
      {
        id: `a_handoff_${pendingHandoff.id}`,
        role: 'assistant',
        text: followUp,
        estimateCard: {
          eventType: pendingHandoff.eventType,
          guestCount: pendingHandoff.guestCount,
          city: pendingHandoff.city,
          eventDate: pendingHandoff.eventDate,
          estimateRange: pendingHandoff.estimateRange,
        },
      },
    ])
    consumeHandoff()
    window.setTimeout(() => inputRef.current?.focus(), 250)
  }, [pendingHandoff, consumeHandoff])

  useEffect(() => {
    if (!isOpen) return
    scrollEndRef.current?.scrollIntoView({ behavior: shouldReduce ? 'auto' : 'smooth' })
  }, [messages, isTyping, isOpen, shouldReduce])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, setIsOpen])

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
              draft,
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
              if (data.qualified) setIsQualified(true)
              setIsTyping(false)
              return
            }
          }
        } catch {
          window.clearTimeout(timer)
        }
      }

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
      }, 360)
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
      `• City: ${draft.city || 'Asansol / Durgapur / Kolkata'}`,
      `• Guests: ${draft.guest_count || 'TBD'}`,
      `• Budget / Estimate: ${draft.budget || 'Not decided yet'}`,
      `• Phone: ${draft.phone || 'Not shared'}`,
    ]
    return buildWhatsAppUrl(BRAND.whatsappDigits, lines.join('\n'))
  }, [draft])

  const showStarterChips = messages.length <= 1 && !isTyping

  return (
    <>
      {/* Refined compact circular Champagne Gold icon button (52×52px) */}
      <AnimatePresence>
        {!isOpen ? (
          <motion.div
            key="concierge-launcher"
            initial={shouldReduce ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            className="group fixed bottom-[72px] right-3.5 z-40 md:bottom-6 md:right-6"
          >
            {/* Desktop hover-only tooltip */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[60px] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-sm border border-[rgba(212,175,55,0.38)] bg-[#16151C] px-3 py-1.5 text-xs font-medium text-[#FAF7F2] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 md:block"
            >
              Omega Event Concierge
            </span>
            <button
              type="button"
              onClick={() => {
                setIsOpen(true)
                window.setTimeout(() => inputRef.current?.focus(), 200)
              }}
              aria-label="Open Omega Event Concierge chat"
              className="inline-flex size-[52px] items-center justify-center rounded-full border border-[#F0D882]/70 bg-[#D4AF37] text-[#16151C] shadow-[0_10px_28px_rgba(22,21,28,0.38)] transition-colors hover:bg-[#E5C558] cursor-pointer"
            >
              <Sparkles className="size-5" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Chat Drawer — Full-viewport on <640px, refined Midnight docked panel on desktop */}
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
            className="fixed inset-0 z-[60] flex flex-col overflow-hidden border border-[rgba(212,175,55,0.32)] bg-[#16151C] text-[#FAF7F2] shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[560px] sm:max-h-[calc(100svh-3rem)] sm:w-[385px] sm:rounded-sm"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-[rgba(212,175,55,0.22)] bg-[#121117] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-sm border border-[rgba(212,175,55,0.48)] bg-[#211F2A] font-display text-xl font-semibold text-[#D4AF37]">
                  Ω
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="font-display text-lg font-semibold tracking-wide text-[#FAF7F2]">
                    Omega Event Concierge
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#C6BFB3]">
                    <span className="size-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
                    24/7 Planning Desk • Instant Reply
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Event Concierge"
                className="inline-flex size-9 items-center justify-center rounded-sm border border-[rgba(212,175,55,0.28)] text-[#C6BFB3] transition-colors hover:border-[#D4AF37] hover:text-[#FAF7F2] cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </header>

            <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user'
                return (
                  <div
                    key={msg.id}
                    className={isUser ? 'flex justify-end' : 'flex flex-col items-start gap-2.5'}
                  >
                    {msg.estimateCard ? (
                      <div className="w-full rounded-sm border border-[rgba(212,175,55,0.42)] bg-[linear-gradient(155deg,#272432_0%,#1A1822_100%)] p-3.5">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="font-semibold tracking-[0.14em] text-[#D4AF37]">
                            ESTIMATE LOADED
                          </span>
                          <span className="font-display text-lg font-semibold text-[#FAF7F2]">
                            {msg.estimateCard.estimateRange}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#E5DFD4]">
                          {msg.estimateCard.eventType} • {msg.estimateCard.guestCount} guests • {msg.estimateCard.city}
                          {msg.estimateCard.eventDate ? ` • ${msg.estimateCard.eventDate}` : ''}
                        </p>
                      </div>
                    ) : null}

                    <div
                      className={
                        isUser
                          ? 'max-w-[84%] rounded-sm border border-[rgba(212,175,55,0.42)] bg-[#D4AF37] px-3.5 py-2.5 text-sm font-medium leading-relaxed text-[#16151C]'
                          : 'max-w-[90%] rounded-sm border border-[rgba(212,175,55,0.2)] bg-[#211F2A] px-3.5 py-2.5 text-sm leading-relaxed text-[#FAF7F2]'
                      }
                    >
                      {msg.text}
                    </div>

                    {msg.isSummary ? (
                      <div className="w-full rounded-sm border border-[#D4AF37]/40 bg-[#211F2A] p-3.5 text-xs">
                        <div className="mb-2 flex items-center gap-2 font-semibold text-[#D4AF37]">
                          <CheckCircle2 className="size-4 shrink-0" />
                          <span>Brief Qualified</span>
                        </div>
                        <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
                          <div>
                            <dt className="text-[#C6BFB3]">Event</dt>
                            <dd className="text-[#FAF7F2]">{draft.event_type}</dd>
                          </div>
                          <div>
                            <dt className="text-[#C6BFB3]">Date</dt>
                            <dd className="text-[#FAF7F2]">{draft.event_date}</dd>
                          </div>
                          <div>
                            <dt className="text-[#C6BFB3]">City</dt>
                            <dd className="text-[#FAF7F2]">{draft.city}</dd>
                          </div>
                          <div>
                            <dt className="text-[#C6BFB3]">Guests</dt>
                            <dd className="text-[#FAF7F2]">{draft.guest_count}</dd>
                          </div>
                          <div>
                            <dt className="text-[#C6BFB3]">Budget</dt>
                            <dd className="text-[#FAF7F2]">{draft.budget}</dd>
                          </div>
                          <div>
                            <dt className="text-[#C6BFB3]">Phone</dt>
                            <dd className="text-[#FAF7F2]">{draft.phone}</dd>
                          </div>
                        </dl>
                        <div className="mt-3 flex gap-2">
                          <a
                            href={whatsappBriefUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#D4AF37] px-3 py-2 text-xs font-semibold text-[#16151C] transition-colors hover:bg-[#E5C558]"
                          >
                            <MessageCircle className="size-3.5" />
                            Send on WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="rounded-sm border border-[rgba(212,175,55,0.3)] px-3 py-2 text-xs text-[#FAF7F2] hover:border-[#D4AF37] cursor-pointer"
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
                      className="rounded-sm border border-[rgba(212,175,55,0.38)] bg-[#211F2A] px-3 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/14 cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              ) : null}

              {isTyping ? (
                <div
                  aria-live="polite"
                  className="inline-flex w-fit items-center gap-1.5 rounded-sm border border-[rgba(212,175,55,0.18)] bg-[#211F2A] px-3.5 py-2.5 text-xs text-[#C6BFB3]"
                >
                  <span className="size-1.5 animate-pulse rounded-full bg-[#D4AF37]" />
                  <span>Preparing reply…</span>
                </div>
              ) : null}

              <div ref={scrollEndRef} />
            </div>

            <form
              onSubmit={handleFormSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-[rgba(212,175,55,0.2)] bg-[#121117] px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tell us about your event..."
                aria-label="Message Omega Event Concierge"
                className="h-11 flex-1 rounded-sm border border-[rgba(250,247,242,0.18)] bg-[#16151C] px-3.5 text-sm text-[#FAF7F2] placeholder:text-[#8E887E] focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm bg-[#D4AF37] text-[#16151C] transition-colors hover:bg-[#E5C558] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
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
