'use client'

import { Menu as MenuIcon, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const LINKS = [
  { label: 'Trending', href: '/#trending' },
  { label: 'Movies', href: '/#movies' },
  { label: 'Tv Show', href: '/#tv-show' },
  { label: 'Watchlist', href: '/my-list', className: 'md:hidden' },
]

export function Menu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div className='flex flex-row-reverse items-center md:flex-row'>
        <Link href='/' className='bg-brand rounded px-2 py-1'>
          TMDb
        </Link>
        <button
          type='button'
          aria-label='Menu'
          aria-expanded={isOpen}
          className='flex gap-1 px-4 py-1'
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <MenuIcon />}
          <span className='hidden md:block'>Menu</span>
        </button>
      </div>

      <ul
        inert={!isOpen}
        className={`bg-panel absolute top-14 left-0 z-20 flex flex-col gap-2 rounded-br-lg px-4 py-2 transition-transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {LINKS.map(({ label, href, className }) => (
          <li key={href} className={className}>
            <Link href={href} onClick={() => setIsOpen(false)}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
