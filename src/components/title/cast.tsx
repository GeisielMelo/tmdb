'use client'

import Image from 'next/image'
import { useState } from 'react'
import { imageUrl } from '@/lib/media'
import type { CastMember } from '@/lib/tmdb/types'
import { SectionTitle } from '../section-title'

const STEP = 6
const BUTTON = 'm-2 rounded-lg border border-zinc-700 px-2 py-1 transition-all hover:text-white/50'

export function Cast({ cast }: { cast: CastMember[] }) {
  const [visible, setVisible] = useState(STEP)
  const members = cast.filter(({ profile_path }) => profile_path)

  if (!members.length) return null

  return (
    <section className='flex justify-center p-8'>
      <div className='w-full max-w-5xl'>
        <SectionTitle>Top Cast</SectionTitle>
        <ul className='xs:grid-cols-3 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-6'>
          {members.slice(0, visible).map(({ credit_id, name, character, profile_path }) => (
            <li key={credit_id} className='rounded-lg bg-zinc-700 shadow shadow-black/60'>
              <Image
                className='aspect-[138/175] w-full rounded-t bg-zinc-600 object-cover'
                src={imageUrl(profile_path!, 'w185')}
                alt={name}
                width={185}
                height={235}
              />
              <div className='h-16 p-2'>
                <p className='truncate'>{name}</p>
                <p className='truncate'>{character}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className='mt-6 text-center'>
          {visible < members.length && (
            <button type='button' className={BUTTON} onClick={() => setVisible(visible + STEP)}>
              More
            </button>
          )}
          {visible > STEP && (
            <button type='button' className={BUTTON} onClick={() => setVisible(STEP)}>
              Hide
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
