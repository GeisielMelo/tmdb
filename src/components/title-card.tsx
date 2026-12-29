import { MinusCircle, PlusCircle, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { posterUrl, titleHref, type Card } from '@/lib/media'
import { WatchlistButton } from './watchlist-button'

export function TitleCard({ card }: { card: Card }) {
  return (
    <article className='flex h-full flex-col rounded bg-zinc-700 text-white shadow shadow-black/60'>
      <Link href={titleHref(card)}>
        <Image
          className='aspect-[9/13] w-full rounded-t bg-zinc-600 object-cover'
          src={posterUrl(card.poster)}
          alt={`${card.title} poster`}
          width={500}
          height={722}
          sizes='(min-width: 1024px) 17vw, 50vw'
        />
      </Link>

      <div className='flex items-center px-2 pt-2'>
        <p>{card.vote}</p>
        <Star className='h-3 text-yellow-300' />
      </div>

      <p className='h-[60px] overflow-hidden px-2 text-[calc(.6em+0.7vw)] leading-7'>{card.title}</p>

      <div className='mt-auto mb-4 w-full px-2'>
        <WatchlistButton
          card={card}
          className='mt-2 flex w-full items-center justify-center gap-1 rounded bg-zinc-600 py-1 transition-all hover:bg-zinc-500'
          addIcon={<PlusCircle className='h-4' />}
          removeIcon={<MinusCircle className='h-4' />}
        >
          WATCHLIST
        </WatchlistButton>
      </div>
    </article>
  )
}
