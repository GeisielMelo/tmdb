'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import type { Card } from '@/lib/media'
import { SectionTitle } from './section-title'
import { TitleCard } from './title-card'

const ARROWS = [
  { label: 'Previous titles', direction: -1, side: 'left-0 rounded-r', Icon: ChevronLeft },
  { label: 'More titles', direction: 1, side: 'right-0 rounded-l', Icon: ChevronRight },
]

export function Carousel({ id, title, cards }: { id: string; title: string; cards: Card[] }) {
  const track = useRef<HTMLUListElement>(null)

  if (!cards.length) return null

  const slide = (direction: number) => {
    const list = track.current
    const slideWidth = list?.firstElementChild?.clientWidth ?? 0
    list?.scrollBy({ left: direction * slideWidth, behavior: 'smooth' })
  }

  return (
    <section id={id}>
      <SectionTitle className='ml-8'>{title}</SectionTitle>
      <div className='relative px-8'>
        <ul ref={track} className='flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto'>
          {cards.map((card) => (
            <li
              key={`${card.type}-${card.id}`}
              className='xs:basis-1/2 shrink-0 basis-full snap-start px-1 min-[475px]:basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6 xl:basis-[calc(100%/7)]'
            >
              <TitleCard card={card} />
            </li>
          ))}
        </ul>
        {ARROWS.map(({ label, direction, side, Icon }) => (
          <button
            key={label}
            type='button'
            aria-label={label}
            className={`absolute top-0 z-10 h-full w-[1.8rem] bg-black/30 text-transparent transition-all hover:bg-black/50 hover:text-zinc-300 ${side}`}
            onClick={() => slide(direction)}
          >
            <Icon />
          </button>
        ))}
      </div>
    </section>
  )
}
