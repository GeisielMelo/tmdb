'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className='flex flex-col items-center gap-2 px-4 py-32 text-center'>
      <h1 className='text-3xl font-semibold'>This page could not load</h1>
      <p className='text-white/70'>TMDB did not answer. Try again in a moment.</p>
      <button type='button' onClick={reset} className='underline'>
        Try again
      </button>
    </section>
  )
}
