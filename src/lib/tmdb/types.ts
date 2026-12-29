export type MediaType = 'movie' | 'tv'

export type MediaItem = {
  id: number
  media_type?: string
  title?: string
  name?: string
  poster_path: string | null
  backdrop_path: string | null
  vote_average: number
}

export type Page<T> = {
  page: number
  total_pages: number
  results: T[]
}

export type CastMember = {
  credit_id: string
  name: string
  character: string
  profile_path: string | null
}

export type Review = {
  id: string
  content: string
  author_details: { username: string }
}

export type Video = {
  key: string
  site: string
  type: string
  official: boolean
}

export type Release = { certification: string; release_date: string }

type CountryRelease = {
  iso_3166_1: string
  release_dates: Release[]
}

export type TitleDetails = MediaItem & {
  tagline: string
  overview: string
  runtime?: number
  release_date?: string
  first_air_date?: string
  genres: { id: number; name: string }[]
  credits: { cast: CastMember[] }
  reviews: Page<Review>
  similar: Page<MediaItem>
  videos: { results: Video[] }
  release_dates?: { results: CountryRelease[] }
}
