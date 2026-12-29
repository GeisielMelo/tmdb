import { useSyncExternalStore } from 'react'
import { isMediaType, type Card } from './media'

const STORAGE_KEY = 'watchlist'
const EMPTY: Card[] = []
const listeners = new Set<() => void>()

let savedText: string | null = null
let savedCards = EMPTY

function isCard(value: unknown): value is Card {
  if (typeof value !== 'object' || value === null) return false
  const card = value as Partial<Card>
  return (
    Number.isInteger(card.id) &&
    isMediaType(card.type) &&
    typeof card.title === 'string' &&
    typeof card.vote === 'number' &&
    (card.poster === null || typeof card.poster === 'string')
  )
}

function parse(text: string | null): Card[] {
  try {
    const value: unknown = JSON.parse(text ?? '[]')
    return Array.isArray(value) ? value.filter(isCard) : EMPTY
  } catch {
    return EMPTY
  }
}

function read() {
  const text = localStorage.getItem(STORAGE_KEY)
  if (text !== savedText) {
    savedText = text
    savedCards = parse(text)
  }
  return savedCards
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

const isSame = (a: Card, b: Card) => a.id === b.id && a.type === b.type

function toggle(card: Card) {
  const cards = read()
  const others = cards.filter((saved) => !isSame(saved, card))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(others.length < cards.length ? others : [...cards, card]))
  listeners.forEach((listener) => listener())
}

export function useWatchlist() {
  const cards = useSyncExternalStore(subscribe, read, () => EMPTY)
  return { cards, toggle, has: (card: Card) => cards.some((saved) => isSame(saved, card)) }
}
