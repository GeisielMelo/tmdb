import { Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import {
  findCertification,
  findTrailer,
  formatDuration,
  imageUrl,
  posterUrl,
  releaseDate,
  titleName,
  toCard,
} from '@/lib/media'
import type { MediaType, TitleDetails } from '@/lib/tmdb/types'
import { WatchlistButton } from '../watchlist-button'
import { Certification } from './certification'
import { Score } from './score'
import { Trailer } from './trailer'

const SHADE = 'linear-gradient(to bottom right, rgb(31.5 10.5 10.5), rgb(31.5 10.5 10.5 / 0.84))'

export function Hero({ title, type }: { title: TitleDetails; type: MediaType }) {
  const name = titleName(title)
  const card = toCard(title, type)
  const date = releaseDate(title)
  const trailer = findTrailer(title.videos.results)
  const duration = formatDuration(title.runtime)
  const backdrop = title.backdrop_path ? `, url(${imageUrl(title.backdrop_path, 'w1280')})` : ''

  return (
    <section
      className='flex flex-col bg-cover bg-no-repeat md:flex-row md:justify-center md:p-8'
      style={{ backgroundImage: SHADE + backdrop }}
    >
      <div className='flex w-full max-w-7xl flex-col md:flex-row'>
        <Image
          className='m-8 aspect-[9/13] w-full max-w-[200px] self-start rounded-lg object-cover shadow-lg md:m-0 md:max-w-[300px]'
          src={posterUrl(title.poster_path)}
          alt={`${name} poster`}
          width={500}
          height={722}
          sizes='300px'
          preload
        />
        <div className='flex flex-col justify-start bg-slate-700 p-8 md:bg-transparent md:pt-0'>
          <h1 className='text-[calc(.7em+3vw)] font-bold md:text-4xl'>
            {name} {date && `(${date.slice(0, 4)})`}
          </h1>
          <ul className='flex flex-wrap gap-2'>
            {title.genres.map((genre) => (
              <li key={genre.id}>{genre.name}</li>
            ))}
            {duration && <li>{duration}</li>}
          </ul>

          <div className='mt-4 flex items-center gap-2'>
            <Score vote={title.vote_average} />
            {trailer && <Trailer title={name} videoKey={trailer.key} />}
            {card && (
              <WatchlistButton
                card={card}
                className='bg-brand flex items-center justify-center rounded-[50%] px-1 py-2'
                addIcon={<Plus className='h-4' />}
                removeIcon={<Minus className='h-4' />}
              />
            )}
          </div>

          <p className='my-4 text-[1.1rem] italic opacity-70'>{title.tagline}</p>
          {title.overview && <h2 className='text-lg font-semibold'>Overview</h2>}
          <p className='mt-2 mb-4'>{title.overview}</p>
          <Certification release={findCertification(title)} />
        </div>
      </div>
    </section>
  )
}
