'use client'

import { Search as SearchIcon, X } from 'lucide-react'
import Form from 'next/form'
import { useState } from 'react'

function SearchForm({ onSubmit }: { onSubmit?: () => void }) {
  return (
    <Form action='/search' className='flex w-full rounded bg-white text-black' onSubmit={onSubmit}>
      <select name='type' aria-label='Type' className='rounded-l border-r border-zinc-400 bg-white outline-none'>
        <option value='movie'>Movies</option>
        <option value='tv'>Series</option>
      </select>
      <input
        name='q'
        type='text'
        required
        aria-label='Search TMDb'
        placeholder='Search TMDb'
        className='w-full px-2 outline-none'
      />
      <button type='submit' aria-label='Search' className='mx-4 my-1 text-zinc-500'>
        <SearchIcon />
      </button>
    </Form>
  )
}

export function Search() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className='flex w-full justify-end'>
      <div className='hidden w-full md:block'>
        <SearchForm />
      </div>
      <button type='button' aria-label='Open search' className='md:hidden' onClick={() => setIsOpen(true)}>
        <SearchIcon />
      </button>

      {isOpen && (
        <div className='bg-panel fixed top-0 left-0 z-20 flex w-full px-2 py-3 md:hidden'>
          <SearchForm onSubmit={() => setIsOpen(false)} />
          <button
            type='button'
            aria-label='Close search'
            className='ml-2 px-2 text-zinc-500'
            onClick={() => setIsOpen(false)}
          >
            <X />
          </button>
        </div>
      )}
    </div>
  )
}
