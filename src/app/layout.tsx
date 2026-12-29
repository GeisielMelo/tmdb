import type { Metadata } from 'next'
import { Source_Sans_3 } from 'next/font/google'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { getLanguage } from '@/lib/language-server'
import './globals.css'

const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans' })

export const metadata: Metadata = {
  title: { default: 'TMDb', template: '%s | TMDb' },
  description: 'Search movies and TV shows, with trailers, cast and reviews from TMDB.',
}

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const language = await getLanguage()

  return (
    <html lang={language} className={sourceSans.variable}>
      <body className='flex min-h-dvh flex-col bg-canvas font-sans text-white'>
        <Header language={language} />
        <main className='flex-1'>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
