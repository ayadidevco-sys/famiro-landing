// @vitest-environment jsdom
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { en } from '../src/i18n/locales/en'
import { fr } from '../src/i18n/locales/fr'

function renderApp(initialEntries: string[] = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.className = ''
  document.documentElement.lang = 'en'
  document.title = ''
})

describe('FAQ accordion', () => {
  it('renders the five questions and toggles with click and Enter', async () => {
    const user = userEvent.setup()
    renderApp()

    const triggers = en.home.faq.items.map((item) =>
      screen.getByRole('button', { name: item.question }),
    )

    expect(triggers).toHaveLength(5)
    expect(triggers[0]).toHaveAttribute('aria-expanded', 'true')

    await user.click(triggers[1])

    expect(triggers[1]).toHaveAttribute('aria-expanded', 'true')
    expect(triggers[0]).toHaveAttribute('aria-expanded', 'false')

    triggers[1].focus()
    await user.keyboard('{Enter}')

    expect(triggers[1]).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('language switching', () => {
  it('updates lang, title, description and visible copy', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(
      screen.getByRole('button', { name: /Language: English/ }),
    )
    await user.click(screen.getByRole('menuitemradio', { name: /Français/ }))

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('fr')
    })

    expect(document.title).toBe(fr.meta.home.title)
    expect(
      document.querySelector('meta[name="description"]'),
    ).toHaveAttribute('content', fr.meta.home.description)
    expect(
      screen.getByRole('heading', { level: 1, name: fr.home.hero.headline }),
    ).toBeInTheDocument()
    expect(window.localStorage.getItem('famiro-locale')).toBe('fr')
  })
})

describe('theme toggle', () => {
  it('switches polarity and persists the preference', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(
      screen.getByRole('button', { name: en.nav.themeToggleDark }),
    )

    await waitFor(() => {
      expect(document.documentElement).toHaveClass('dark')
    })
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(window.localStorage.getItem('famiro-theme')).toBe('dark')
    expect(
      screen.getByRole('button', { name: en.nav.themeToggleLight }),
    ).toBeInTheDocument()
  })
})

describe('mobile navigation drawer', () => {
  it('opens with the primary links and closes with Escape', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(
      screen.getByRole('button', { name: en.nav.openMenuLabel }),
    )

    const drawer = screen.getByRole('navigation', {
      name: en.nav.mobileNavLabel,
    })

    expect(
      within(drawer).getByRole('link', { name: en.nav.howItWorks }),
    ).toHaveAttribute('href', '/#how-it-works')
    expect(
      within(drawer).getByRole('link', { name: en.nav.earlyAccessCta }),
    ).toHaveAttribute('href', '/#early-access')

    await user.keyboard('{Escape}')

    expect(
      screen.queryByRole('navigation', { name: en.nav.mobileNavLabel }),
    ).not.toBeInTheDocument()
  })
})

describe('delete account form', () => {
  it('blocks submission until permanent deletion is confirmed', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    renderApp(['/delete-account'])

    await user.type(
      screen.getByLabelText(/Registered email address/i),
      'parent@example.com',
    )
    await user.click(
      screen.getByRole('button', {
        name: en.deleteAccount.option2.submitCta,
      }),
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      en.deleteAccount.option2.validationErrors.consent,
    )
    expect(fetchMock).not.toHaveBeenCalled()

    vi.unstubAllGlobals()
  })
})
