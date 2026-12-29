import 'server-only'

const API_URL = 'https://api.themoviedb.org/3'
const CACHE_SECONDS = 3600
const TIMEOUT_MS = 10_000

export async function tmdb<T>(path: string, params: Record<string, string>): Promise<T | null> {
  const key = process.env.TMDB_API_KEY
  if (!key) throw new Error('TMDB_API_KEY is not set')

  const url = new URL(API_URL + path)
  url.search = new URLSearchParams({ ...params, api_key: key }).toString()

  const response = await fetch(url, {
    next: { revalidate: CACHE_SECONDS },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })

  if (response.status === 404) return null
  if (!response.ok) throw new Error(`TMDB answered ${response.status} for ${path}`)
  return response.json()
}
