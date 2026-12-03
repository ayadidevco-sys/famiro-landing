import { en } from './locales/en'
import type { LocaleCode, TranslationSchema } from './types'

export {
  DEFAULT_LOCALE,
  LOCALE_CODES,
  LOCALE_STORAGE_KEY,
  isLocaleCode,
} from './types'

export type * from './types'

export interface LocaleMeta {
  label: string
  englishLabel: string
}

export const LOCALE_META: Record<LocaleCode, LocaleMeta> = {
  fr: { label: 'Français', englishLabel: 'French' },
  en: { label: 'English', englishLabel: 'English' },
  es: { label: 'Español', englishLabel: 'Spanish' },
  pt: { label: 'Português', englishLabel: 'Portuguese' },
  it: { label: 'Italiano', englishLabel: 'Italian' },
  de: { label: 'Deutsch', englishLabel: 'German' },
}

/**
 * Only the default locale rides in the first JavaScript payload, because the
 * pre-rendered HTML is English. Every other locale is its own chunk, loaded
 * when a visitor selects it or opens the language menu.
 */
const dictionaryLoaders: Record<LocaleCode, () => Promise<TranslationSchema>> =
  {
    en: () => Promise.resolve(en),
    fr: () => import('./locales/fr').then((module) => module.fr),
    es: () => import('./locales/es').then((module) => module.es),
    pt: () => import('./locales/pt').then((module) => module.pt),
    it: () => import('./locales/it').then((module) => module.it),
    de: () => import('./locales/de').then((module) => module.de),
  }

const loadedDictionaries = new Map<LocaleCode, TranslationSchema>([
  ['en', en],
])
const pendingDictionaries = new Map<LocaleCode, Promise<TranslationSchema>>()

/** Every locale ships, so the language menus can list them all. */
export function hasDictionary(locale: LocaleCode): boolean {
  return dictionaryLoaders[locale] !== undefined
}

/** The dictionary a locale already holds, so rendering never waits on network. */
export function getLoadedDictionary(locale: LocaleCode): TranslationSchema {
  return loadedDictionaries.get(locale) ?? en
}

export function loadDictionary(
  locale: LocaleCode,
): Promise<TranslationSchema> {
  const loaded = loadedDictionaries.get(locale)

  if (loaded !== undefined) {
    return Promise.resolve(loaded)
  }

  const pending = pendingDictionaries.get(locale)

  if (pending !== undefined) {
    return pending
  }

  const request = dictionaryLoaders[locale]().then(
    (dictionary) => {
      loadedDictionaries.set(locale, dictionary)
      pendingDictionaries.delete(locale)
      return dictionary
    },
    () => {
      // A dropped chunk keeps the page readable in English instead of blank.
      pendingDictionaries.delete(locale)
      return en
    },
  )

  pendingDictionaries.set(locale, request)
  return request
}
