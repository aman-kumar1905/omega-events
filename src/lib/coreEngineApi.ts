import { buildWhatsAppUrl, normalizeIndianPhone } from '@/lib/utils'
import { BRAND } from '@/data/omegaContent'

export const CLIENT_ID = 'omega_events' as const

export const API_BASE_URL = ((import.meta.env.VITE_API_BASE_URL as string | undefined) || '')
  .trim()
  .replace(/\/+$/, '')

const EXPLICIT_LEAD_ENDPOINT = (
  (import.meta.env.VITE_LEAD_ENDPOINT as string | undefined) || ''
).trim()

export const LEAD_ENDPOINT =
  EXPLICIT_LEAD_ENDPOINT || (API_BASE_URL ? `${API_BASE_URL}/submit-lead` : '')

export const CHAT_ENDPOINT = API_BASE_URL ? `${API_BASE_URL}/chat` : ''

export const CORE_ENGINE_HEADERS = {
  'Content-Type': 'application/json',
  'X-Client-ID': CLIENT_ID,
} as const

const SESSION_STORAGE_KEY = 'omega_core_engine_session_id'
const SESSION_ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/

export function clampText(value: string, maxLen = 1480): string {
  const trimmed = value.trim()
  return trimmed.length > maxLen ? trimmed.slice(0, maxLen) : trimmed
}

/**
 * Generates and persists a visitor session ID strictly matching ^[a-zA-Z0-9_-]{8,64}$.
 */
export function getOrCreateSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY)
    if (existing && SESSION_ID_PATTERN.test(existing)) {
      return existing
    }
  } catch {
    // ignore storage restrictions
  }

  const timePart = Date.now().toString(36)
  const randBytes = new Uint8Array(8)
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(randBytes)
  } else {
    for (let i = 0; i < randBytes.length; i++) {
      randBytes[i] = Math.floor(Math.random() * 256)
    }
  }
  const randPart = Array.from(randBytes, (b) => b.toString(16).padStart(2, '0')).join('')
  const generated = `omega_${timePart}_${randPart}`.slice(0, 32)

  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, generated)
  } catch {
    // ignore storage restrictions
  }

  return generated
}

export interface ChatTurn {
  role: 'user' | 'assistant'
  content: string
}

export interface ExtractedLead {
  name?: string | null
  phone?: string | null
  email?: string | null
  budget?: string | null
  timeline?: string | null
  requirement_summary?: string | null
}

export interface ChatRequestPayload {
  client_id: typeof CLIENT_ID
  session_id: string
  message: string
  history: ChatTurn[]
}

export interface ChatResponsePayload {
  reply?: string
  lead_score?: string | null
  extracted_lead?: ExtractedLead | null
  ask_for_contact?: boolean
  fallback_used?: string | null
  whatsapp_fallback_url?: string | null
}

export interface SubmitLeadPayload {
  client_id: typeof CLIENT_ID
  session_id: string
  name: string | null
  phone: string | null
  email: null
  budget: string | null
  timeline: string | null
  requirement_summary: string
}

export interface SubmitLeadResponse {
  status?: string
  deduplicated?: boolean
  lead_score?: string | null
  whatsapp_fallback_url?: string | null
}

export function buildOmegaWhatsAppFallback(summaryText?: string): string {
  const message = summaryText?.trim() || BRAND.defaultWhatsAppMessage
  return buildWhatsAppUrl(BRAND.whatsappDigits, message)
}

export async function postCoreEngineChat(
  message: string,
  history: ChatTurn[],
  timeoutMs = 15000,
): Promise<ChatResponsePayload> {
  if (!CHAT_ENDPOINT) {
    throw new Error('CHAT_ENDPOINT not configured')
  }

  const sanitizedHistory: ChatTurn[] = history
    .filter((turn) => (turn.role === 'user' || turn.role === 'assistant') && turn.content.trim().length > 0)
    .slice(-12)
    .map((turn) => ({
      role: turn.role,
      content: clampText(turn.content, 1480),
    }))

  const payload: ChatRequestPayload = {
    client_id: CLIENT_ID,
    session_id: getOrCreateSessionId(),
    message: clampText(message, 1480),
    history: sanitizedHistory,
  }

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(CHAT_ENDPOINT, {
      method: 'POST',
      headers: CORE_ENGINE_HEADERS,
      signal: controller.signal,
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`Chat API error: ${response.status}`)
    }

    return (await response.json()) as ChatResponsePayload
  } finally {
    window.clearTimeout(timer)
  }
}

export async function postCoreEngineLead(
  input: {
    name?: string | null
    phone?: string | null
    budget?: string | null
    timeline?: string | null
    requirement_summary: string
  },
  timeoutMs = 8000,
): Promise<SubmitLeadResponse> {
  if (!LEAD_ENDPOINT) {
    throw new Error('LEAD_ENDPOINT not configured')
  }

  const cleanPhone = input.phone ? normalizeIndianPhone(input.phone) : null
  const payload: SubmitLeadPayload = {
    client_id: CLIENT_ID,
    session_id: getOrCreateSessionId(),
    name: input.name?.trim() ? clampText(input.name, 120) : null,
    phone: cleanPhone && cleanPhone.length >= 10 ? cleanPhone : null,
    email: null,
    budget: input.budget?.trim() ? clampText(input.budget, 120) : null,
    timeline: input.timeline?.trim() ? clampText(input.timeline, 120) : null,
    requirement_summary: clampText(input.requirement_summary, 1480),
  }

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: CORE_ENGINE_HEADERS,
      signal: controller.signal,
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`Lead API error: ${response.status}`)
    }

    return (await response.json()) as SubmitLeadResponse
  } finally {
    window.clearTimeout(timer)
  }
}
