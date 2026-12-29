import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SectionTitle } from '@/components/section-title'
import { TitleCard } from '@/components/title-card'
import { Cast } from '@/components/title/cast'
import { Hero } from '@/components/title/hero'
import { Review } from '@/components/title/review'
import { isMediaType, titleName, toCard } from '@/lib/media'
import { getTitle } from '@/lib/tmdb/queries'

const SIMILAR_COUNT = 6

type Props = PageProps<'/[type]/[id]'>

async function loadTitle(params: Props['params']) {
  const { type, id } = await params
  if (!isMediaType(type) || !/^\d{1,9}$/.test(id)) notFound()
  const title = await getTitle(type, id)
  if (!title) notFound()
  return { type, title }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title } = await loadTitle(params)
  return { title: titleName(title), description: title.tagline || title.overview }
}

export default async function TitlePage({ params }: Props) {
  const { type, title } = await loadTitle(params)
  const similar = title.similar.results.flatMap((item) => toCard(item, type) ?? []).slice(0, SIMILAR_COUNT)

  return (
    <>
      <Hero title={title} type={type} />
      {similar.length > 0 && (
        <section className='w-full py-4'>
          <SectionTitle className='ml-8 capitalize'>{type}</SectionTitle>
          <div className='grid grid-cols-2 gap-4 px-8 md:grid-cols-3 lg:grid-cols-6'>
            {similar.map((card) => (
              <TitleCard key={card.id} card={card} />
            ))}
          </div>
        </section>
      )}
      <Cast cast={title.credits.cast} />
      <section className='flex justify-center p-8'>
        <div className='w-full max-w-5xl'>
          {title.reviews.results.map(({ id, content, author_details }) => (
            <Review key={id} username={author_details.username} content={content} />
          ))}
        </div>
      </section>
    </>
  )
}
