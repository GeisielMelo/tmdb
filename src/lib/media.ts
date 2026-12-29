import type { MediaItem, MediaType, TitleDetails, Video } from './tmdb/types'

export type Card = {
  id: number
  type: MediaType
  title: string
  poster: string | null
  vote: number
}

const CERTIFICATION_COUNTRY = 'BR'

export const imageUrl = (path: string, size: 'w185' | 'w500' | 'w1280') => `https://image.tmdb.org/t/p/${size}${path}`

export const posterUrl = (path: string | null) => (path ? imageUrl(path, 'w500') : '/poster-not-found.jpg')

export const titleHref = ({ type, id }: Card) => `/${type}/${id}`

export const isMediaType = (value: unknown): value is MediaType => value === 'movie' || value === 'tv'

export const titleName = ({ title, name }: MediaItem) => title || name || 'Untitled'

export function toCard(item: MediaItem, fallbackType?: MediaType): Card | null {
  const type = item.media_type ?? fallbackType
  if (!isMediaType(type)) return null

  return {
    id: item.id,
    type,
    title: titleName(item),
    poster: item.poster_path,
    vote: Number(item.vote_average.toFixed(1)),
  }
}

export const releaseDate = ({ release_date, first_air_date }: TitleDetails) => release_date || first_air_date

export function formatDuration(minutes: number | undefined) {
  return minutes ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : null
}

export function findTrailer(videos: Video[]) {
  const official = videos.filter(({ official, site }) => official && site === 'YouTube')
  return ['Trailer', 'Teaser'].flatMap((type) => official.find((video) => video.type === type) ?? [])[0]
}

export function findCertification({ release_dates }: TitleDetails) {
  const releases = release_dates?.results.find(({ iso_3166_1 }) => iso_3166_1 === CERTIFICATION_COUNTRY)?.release_dates
  return releases?.find(({ certification }) => certification) ?? releases?.[0]
}
