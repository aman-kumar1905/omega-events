import { createContext, useContext } from 'react'

export interface ConciergeHandoffPayload {
  id: number
  eventType: string
  guestCount: string
  tier: string
  city: string
  eventDate: string
  estimateRange: string
  promptText: string
}

export interface ConciergeContextValue {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  pendingHandoff: ConciergeHandoffPayload | null
  openWithEstimate: (payload: Omit<ConciergeHandoffPayload, 'id'>) => void
  consumeHandoff: () => void
}

export const ConciergeContext = createContext<ConciergeContextValue | null>(null)

export function useConcierge() {
  const ctx = useContext(ConciergeContext)
  if (!ctx) {
    throw new Error('useConcierge must be used within a ConciergeProvider')
  }
  return ctx
}
