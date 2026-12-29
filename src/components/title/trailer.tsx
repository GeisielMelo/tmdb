'use client'

import { Play, X } from 'lucide-react'
import { useRef, useState } from 'react'

export function Trailer({ title, videoKey }: { title: string; videoKey: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const open = () => {
    dialog.current?.showModal()
    setIsOpen(true)
  }

  return (
    <>
      <button
        type='button'
        aria-label='Play trailer'
        className='bg-brand flex items-center justify-center rounded-[50%] px-1 py-2'
        onClick={open}
      >
        <Play className='h-4' />
      </button>
      <dialog
        ref={dialog}
        className='m-auto w-full max-w-[640px] bg-transparent p-4 text-white backdrop:bg-[rgb(15_15_15/0.9)]'
        onClose={() => setIsOpen(false)}
        onClick={({ target }) => target === dialog.current && dialog.current.close()}
      >
        <div className='my-2 flex justify-between font-semibold'>
          <h2>{title}</h2>
          <button
            type='button'
            aria-label='Close trailer'
            className='hover:text-red-700'
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {isOpen && (
          <iframe
            className='aspect-video w-full'
            src={`https://www.youtube-nocookie.com/embed/${videoKey}`}
            title={`${title} trailer`}
            allow='fullscreen; encrypted-media; picture-in-picture'
          />
        )}
      </dialog>
    </>
  )
}
