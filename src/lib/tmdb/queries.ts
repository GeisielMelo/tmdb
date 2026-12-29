import { cache } from 'react'
import { getLanguage } from '../language-server'
import { toCard, type Card } from '../media'
import { tmdb } from './client'
import type { MediaItem, MediaType, Page, TitleDetails } from './types'

export type SearchPage = { cards: Card[]; totalPages: number }

const TRENDING_PATHS = {
  all: '/trending/all/week',
  movie: '/trending/movie/day',
  tv: '/trending/tv/day',
}

export async function getTrending(list: keyof typeof TRENDING_PATHS): Promise<MediaItem[]> {
  const page = await tmdb<Page<MediaItem>>(TRENDING_PATHS[list], { language: await getLanguage() })
  return page?.results ?? []
}

export async function searchTitles(type: MediaType, query: string, page: number): Promise<SearchPage> {
  const result = await tmdb<Page<MediaItem>>(`/search/${type}`, {
    query,
    page: String(page),
    include_adult: 'false',
    language: await getLanguage(),
  })

  return {
    cards: result?.results.flatMap((item) => toCard(item, type) ?? []) ?? [],
    totalPages: result?.total_pages ?? 0,
  }
}

export const getTitle = cache(async (type: MediaType, id: string) => {
  const related = ['credits', 'reviews', 'similar', 'videos']
  if (type === 'movie') related.push('release_dates')

  return tmdb<TitleDetails>(`/${type}/${id}`, {
    language: await getLanguage(),
    append_to_response: related.join(','),
  })
})
