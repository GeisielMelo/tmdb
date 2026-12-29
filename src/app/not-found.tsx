import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className='flex flex-col items-center gap-2 px-4 py-32 text-center'>
      <h1 className='text-3xl font-semibold'>Page not found</h1>
      <Link href='/' className='underline'>
        Go to the home page
      </Link>
    </section>
  )
}
