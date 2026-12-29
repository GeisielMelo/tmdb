import 'server-only'
import { cookies, headers } from 'next/headers'
import { DEFAULT_LANGUAGE, findLanguage, LANGUAGE_COOKIE } from './language'

export async function getLanguage() {
  const chosen = findLanguage((await cookies()).get(LANGUAGE_COOKIE)?.value)
  if (chosen) return chosen

  const accepted = (await headers()).get('accept-language')?.split(',') ?? []
  return accepted.map((tag) => findLanguage(tag)).find(Boolean) ?? DEFAULT_LANGUAGE
}
