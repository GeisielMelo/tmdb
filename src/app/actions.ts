'use server'

import { cookies } from 'next/headers'
import { findLanguage, LANGUAGE_COOKIE } from '@/lib/language'
import { isMediaType } from '@/lib/media'
import { searchTitles, type SearchPage } from '@/lib/tmdb/queries'
import type { MediaType } from '@/lib/tmdb/types'

const YEAR_SECONDS = 60 * 60 * 24 * 365
const MAX_SEARCH_PAGE = 500

export async function setLanguage(value: string) {
  const language = findLanguage(value)
  if (!language) return
  const store = await cookies()
  store.set(LANGUAGE_COOKIE, language, { maxAge: YEAR_SECONDS, sameSite: 'lax', httpOnly: true })
}

export async function loadSearchPage(type: MediaType, query: string, page: number): Promise<SearchPage> {
  const isValid =
    isMediaType(type) && typeof query === 'string' && Number.isInteger(page) && page > 0 && page <= MAX_SEARCH_PAGE
  return isValid ? searchTitles(type, query, page) : { cards: [], totalPages: 0 }
}
