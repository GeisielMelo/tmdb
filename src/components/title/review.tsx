'use client'

import { useState } from 'react'

const PREVIEW_WORDS = 20

export function Review({ username, content }: { username: string; content: string }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const words = content.split(/\s+/)
  const isLong = words.length > PREVIEW_WORDS
  const preview = isLong ? `${words.slice(0, PREVIEW_WORDS).join(' ')}...` : content

  return (
    <article className='mb-8 flex'>
      <div
        aria-hidden
        className='mr-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-[50%] bg-zinc-700 uppercase'
      >
        {username[0]}
      </div>
      <div className='min-w-0'>
        <h3 className='text-zinc-500'>@{username}</h3>
        <p className='mb-2 break-words whitespace-pre-line text-white/70'>{isExpanded ? content : preview}</p>
        {isLong && (
          <button
            type='button'
            className='font-semibold text-zinc-500 transition-all hover:text-zinc-300'
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Show Less' : 'Show More'}
          </button>
        )}
      </div>
    </article>
  )
}
