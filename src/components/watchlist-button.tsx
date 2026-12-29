'use client'

import type { ReactNode } from 'react'
import type { Card } from '@/lib/media'
import { useWatchlist } from '@/lib/watchlist'

type Props = { card: Card; className: string; children?: ReactNode; addIcon: ReactNode; removeIcon: ReactNode }

export function WatchlistButton({ card, className, children, addIcon, removeIcon }: Props) {
  const { has, toggle } = useWatchlist()
  const isAdded = has(card)

  return (
    <button
      type='button'
      className={className}
      aria-label={`${isAdded ? 'Remove from' : 'Add to'} watchlist: ${card.title}`}
      onClick={() => toggle(card)}
    >
      {children}
      {isAdded ? removeIcon : addIcon}
    </button>
  )
}
