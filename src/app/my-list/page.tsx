import type { Metadata } from 'next'
import { WatchlistGrid } from '@/components/watchlist-grid'

export const metadata: Metadata = { title: 'Watchlist' }

export default function WatchlistPage() {
  return (
    <section className='mx-auto w-full max-w-7xl px-2 pt-4 pb-8 md:px-8'>
      <h1 className='mb-4'>Watchlist</h1>
      <WatchlistGrid />
    </section>
  )
}
