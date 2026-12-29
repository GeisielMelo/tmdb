'use client'

import { useTransition } from 'react'
import { setLanguage } from '@/app/actions'
import { LANGUAGES } from '@/lib/language'

export function LanguageSelect({ language }: { language: string }) {
  const [isSaving, startSaving] = useTransition()

  return (
    <select
      key={language}
      aria-label='Language'
      className='bg-panel hidden border-none text-white md:block'
      defaultValue={language}
      disabled={isSaving}
      onChange={({ target }) => startSaving(() => setLanguage(target.value))}
    >
      {LANGUAGES.map(({ value, label }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  )
}
