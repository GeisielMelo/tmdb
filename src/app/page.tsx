import { Carousel } from '@/components/carousel'
import { imageUrl, toCard } from '@/lib/media'
import { getTrending } from '@/lib/tmdb/queries'
import type { MediaItem } from '@/lib/tmdb/types'

const pickBackdrop = (items: MediaItem[]) => {
  const paths = items.flatMap((item) => item.backdrop_path ?? [])
  return paths[Math.floor(Math.random() * paths.length)]
}

export default async function HomePage() {
  const [trending, movies, series] = await Promise.all([getTrending('all'), getTrending('movie'), getTrending('tv')])
  const backdrop = pickBackdrop(trending)
  const sections = [
    { id: 'trending', title: 'Trending', items: trending },
    { id: 'movies', title: 'Movies', items: movies },
    { id: 'tv-show', title: 'Tv Show', items: series },
  ]

  return (
    <>
      <h1 className='sr-only'>Trending movies and TV shows</h1>
      {backdrop && (
        <div
          className='h-[18.75rem] bg-cover bg-center md:h-[31.25rem]'
          style={{ backgroundImage: `url(${imageUrl(backdrop, 'w1280')})` }}
        />
      )}
      <div className='flex flex-col mt-8 gap-8'>
        {sections.map(({ id, title, items }) => (
          <Carousel key={id} id={id} title={title} cards={items.flatMap((item) => toCard(item) ?? [])} />
        ))}
      </div>
    </>
  )
}
