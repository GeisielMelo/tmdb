'use client'

import { useWatchlist } from '@/lib/watchlist'
import { CardGrid } from './card-grid'
import { TitleCard } from './title-card'

export function WatchlistGrid() {
  const { cards } = useWatchlist()

  return (
    <CardGrid>
      {cards.map((card) => (
        <TitleCard key={`${card.type}-${card.id}`} card={card} />
      ))}
    </CardGrid>
  )
}
