import { BookmarkPlus } from 'lucide-react'
import Link from 'next/link'
import { LanguageSelect } from './language-select'
import { Menu } from './menu'
import { Search } from './search'

export function Header({ language }: { language: string }) {
  return (
    <header className='bg-panel flex w-full items-center justify-center px-2 text-white md:px-8'>
      <nav className='my-3 flex w-full max-w-7xl items-center gap-2'>
        <Menu />
        <Search />
        <Link href='/my-list' className='ml-2 hidden md:flex'>
          <BookmarkPlus />
          Watchlist
        </Link>
        <LanguageSelect language={language} />
      </nav>
    </header>
  )
}
