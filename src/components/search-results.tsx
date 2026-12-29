'use client'

import { useCallback, useEffect, useRef, useState, useTransition } from 'react'
import { loadSearchPage } from '@/app/actions'
import type { SearchPage } from '@/lib/tmdb/queries'
import type { MediaType } from '@/lib/tmdb/types'
import { CardGrid } from './card-grid'
import { Spinner } from './spinner'
import { TitleCard } from './title-card'

type Props = { type: MediaType; query: string; initial: SearchPage }

export function SearchResults({ type, query, initial }: Props) {
  const [cards, setCards] = useState(initial.cards)
  const [page, setPage] = useState(1)
  const [failed, setFailed] = useState(false)
  const [isLoading, startLoading] = useTransition()
  const end = useRef<HTMLDivElement>(null)
  const hasMore = page < initial.totalPages

  const loadMore = useCallback(() => {
    startLoading(async () => {
      try {
        const next = await loadSearchPage(type, query, page + 1)
        setCards((current) => {
          const known = new Set(current.map(({ id }) => id))
          return [...current, ...next.cards.filter(({ id }) => !known.has(id))]
        })
        setPage(page + 1)
        setFailed(false)
      } catch {
        setFailed(true)
      }
    })
  }, [type, query, page])

  useEffect(() => {
    if (!end.current || !hasMore || isLoading || failed) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && loadMore())
    observer.observe(end.current)
    return () => observer.disconnect()
  }, [hasMore, isLoading, failed, loadMore])

  return (
    <>
      <CardGrid>
        {cards.map((card) => (
          <TitleCard key={card.id} card={card} />
        ))}
      </CardGrid>
      {isLoading && <Spinner />}
      {failed && !isLoading && (
        <button type='button' className='my-8 underline' onClick={loadMore}>
          Could not load more titles. Try again
        </button>
      )}
      <div ref={end} />
    </>
  )
}
