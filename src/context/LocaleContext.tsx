import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import {
  DEFAULT_LOCALE,
  getLoadedDictionary,
  hasDictionary,
  isLocaleCode,
  LOCALE_STORAGE_KEY,
  loadDictionary,
  type LocaleCode,
  type TranslationSchema,
} from '@/i18n'

interface LocaleContextValue {
  locale: LocaleCode
  setLocale: (locale: LocaleCode) => void
  t: TranslationSchema
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

const LOCALE_CHANGE_EVENT = 'famiro:localechange'

function readStoredLocale(): string | null {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)

    if (stored !== null) {
      return stored
    }
  } catch {
    // Storage can be blocked in private mode. Try the per-tab copy below.
  }

  try {
    return window.sessionStorage.getItem(LOCALE_STORAGE_KEY)
  } catch {
    return null
  }
}

/**
 * Reads what the page should say. The `?lang` query wins so shared links
 * always land in the sender's language, then the visitor's saved choice, then
 * the browser language.
 */
function readPreferredLocale(): LocaleCode {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')

  if (isLocaleCode(fromUrl) && hasDictionary(fromUrl)) {
    return fromUrl
  }

  const stored = readStoredLocale()

  if (isLocaleCode(stored) && hasDictionary(stored)) {
    return stored
  }

  const browserLocale = window.navigator.language.slice(0, 2).toLowerCase()

  if (isLocaleCode(browserLocale) && hasDictionary(browserLocale)) {
    return browserLocale
  }

  return DEFAULT_LOCALE
}

function subscribeToLocale(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange)
  window.addEventListener(LOCALE_CHANGE_EVENT, onStoreChange)

  return () => {
    window.removeEventListener('storage', onStoreChange)
    window.removeEventListener(LOCALE_CHANGE_EVENT, onStoreChange)
  }
}

function persistLocale(locale: LocaleCode): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Fall back to a per-tab choice so private mode still switches language.
    try {
      window.sessionStorage.setItem(LOCALE_STORAGE_KEY, locale)
    } catch {
      // Persisting the choice is optional. The page keeps its state anyway.
    }
  }

  // A deep link keeps working after the visitor changes language, while
  // ordinary visits never gain a query parameter.
  const url = new URL(window.location.href)

  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang', locale)
    window.history.replaceState(null, '', url)
  }
}

/**
 * The pre-rendered HTML always ships the default locale, so hydration uses it
 * too and stays free of the React #418 mismatch. Once hydration is done, the
 * store switches to the visitor's saved or detected language.
 */
function getServerLocale(): LocaleCode {
  return DEFAULT_LOCALE
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    readPreferredLocale,
    getServerLocale,
  )

  // The pre-rendered HTML is English, so hydration starts English too and the
  // visitor's own dictionary takes over once its chunk arrives.
  const [dictionary, setDictionary] = useState<TranslationSchema>(() =>
    getLoadedDictionary(locale),
  )

  useEffect(() => {
    let active = true

    void loadDictionary(locale).then((next) => {
      if (active) {
        setDictionary(next)
      }
    })

    return () => {
      active = false
    }
  }, [locale])

  const setLocale = useCallback((next: LocaleCode) => {
    if (!hasDictionary(next)) {
      return
    }

    persistLocale(next)
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT))
  }, [])

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: dictionary,
    }),
    [dictionary, locale, setLocale],
  )

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext)

  if (context === null) {
    throw new Error('useLocale must be used inside a LocaleProvider')
  }

  return context
}
