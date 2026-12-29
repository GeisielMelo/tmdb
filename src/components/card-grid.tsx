import type { ReactNode } from 'react'

export function CardGrid({ children }: { children: ReactNode }) {
  return (
    <div className='xs:grid-cols-3 grid w-full max-w-7xl grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6'>
      {children}
    </div>
  )
}
