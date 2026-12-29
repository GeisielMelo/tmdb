const LINKS = [
  { label: 'GitHub', href: 'https://github.com/GeisielMelo' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/geisiel' },
]

export function Footer() {
  return (
    <footer className='mt-8 flex flex-col items-center justify-center gap-4 bg-black px-4 pt-8 pb-4 text-center text-white'>
      <ul className='flex flex-wrap gap-4'>
        {LINKS.map(({ label, href }) => (
          <li key={href}>
            <a className='p-2' href={href} target='_blank' rel='noreferrer'>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p className='text-sm text-zinc-400'>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    </footer>
  )
}
