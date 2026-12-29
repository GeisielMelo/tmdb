export const LANGUAGE_COOKIE = 'language'
export const DEFAULT_LANGUAGE = 'en-US'

export const LANGUAGES = [
  { value: 'en-US', label: 'EN' },
  { value: 'pt-BR', label: 'PT' },
  { value: 'es-ES', label: 'ES' },
  { value: 'de-DE', label: 'DE' },
  { value: 'fr-FR', label: 'FR' },
]

export function findLanguage(tag: string | undefined) {
  if (!tag) return undefined
  const base = tag.trim().slice(0, 2).toLowerCase()
  return LANGUAGES.find(({ value }) => value === tag || value.startsWith(`${base}-`))?.value
}
