import type { Metadata } from 'next'
import { SearchResults } from '@/components/search-results'
import { isMediaType } from '@/lib/media'
import { searchTitles } from '@/lib/tmdb/queries'

export const metadata: Metadata = { title: 'Search' }

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

export default async function SearchPage({ searchParams }: PageProps<'/search'>) {
  const params = await searchParams
  const query = first(params.q)?.trim() ?? ''
  const requestedType = first(params.type)
  const type = isMediaType(requestedType) ? requestedType : 'movie'
  const results = query ? await searchTitles(type, query, 1) : { cards: [], totalPages: 0 }

  return (
    <section className='mx-auto w-full max-w-7xl px-2 pt-4 pb-8 md:px-8'>
      <h1 className='mb-4'>{query ? `Search: ${query}.` : 'Search for a movie or series.'}</h1>
      {query && results.cards.length === 0 && <p className='text-white/70'>Nothing found.</p>}
      <SearchResults key={`${type}:${query}`} type={type} query={query} initial={results} />
    </section>
  )
}
