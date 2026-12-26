import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Strips +91 prefix, spaces, dashes, and parentheses, then returns true
 * if the result is a valid 10-digit Indian mobile number starting with 6-9.
 */
export function normalizeIndianPhone(raw: string): string {
  const digitsOnly = raw.replace(/\D/g, '')
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2)
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1)
  }
  return digitsOnly
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw)
  return /^[6-9]\d{9}$/.test(normalized)
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`
}

export function formatInrLakhs(amountLakhs: number): string {
  if (!Number.isFinite(amountLakhs) || amountLakhs <= 0) {
    return '₹2.5L'
  }
  const rounded = Math.round(amountLakhs * 10) / 10
  return Number.isInteger(rounded) ? `₹${rounded}L` : `₹${rounded.toFixed(1)}L`
}
