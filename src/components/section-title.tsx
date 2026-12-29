import type { ReactNode } from 'react'

export function SectionTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`mb-4 max-w-max rounded-full border border-zinc-700 px-4 py-0.5 text-lg font-semibold text-white ${className}`}
    >
      {children}
    </h2>
  )
}
