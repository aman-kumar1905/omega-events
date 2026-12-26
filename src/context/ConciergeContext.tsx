import { useCallback, useState, type ReactNode } from 'react'
import { ConciergeContext, type ConciergeHandoffPayload } from '@/context/useConcierge'

export function ConciergeProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [pendingHandoff, setPendingHandoff] = useState<ConciergeHandoffPayload | null>(null)

  const openWithEstimate = useCallback((payload: Omit<ConciergeHandoffPayload, 'id'>) => {
    setPendingHandoff({ ...payload, id: Date.now() })
    setIsOpen(true)
  }, [])

  const consumeHandoff = useCallback(() => {
    setPendingHandoff(null)
  }, [])

  return (
    <ConciergeContext.Provider
      value={{
        isOpen,
        setIsOpen,
        pendingHandoff,
        openWithEstimate,
        consumeHandoff,
      }}
    >
      {children}
    </ConciergeContext.Provider>
  )
}
