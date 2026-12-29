import type { Release } from '@/lib/tmdb/types'

const COLORS: Record<string, string> = {
  L: '#3aa847',
  '10': '#5aa5c3',
  '12': '#f9b32e',
  '14': '#eb7e35',
  '16': '#ec362f',
  '18': '#211c19',
}

const formatDate = (date: string) => date.slice(0, 10).split('-').reverse().join('/')

export function Certification({ release }: { release: Release | undefined }) {
  if (!release) return null

  return (
    <div className='flex items-center gap-2'>
      <span
        className='flex h-8 w-8 items-center justify-center rounded-md border border-zinc-400 text-sm'
        style={{ background: COLORS[release.certification] }}
      >
        {release.certification || 'NR'}
      </span>
      <span>{formatDate(release.release_date)}</span>
    </div>
  )
}
