import { describe, expect, it } from 'vitest'
import { de } from '../src/i18n/locales/de'
import { en } from '../src/i18n/locales/en'
import { es } from '../src/i18n/locales/es'
import { fr } from '../src/i18n/locales/fr'
import { it as itLocale } from '../src/i18n/locales/it'
import { pt } from '../src/i18n/locales/pt'
import type { TranslationSchema } from '../src/i18n/types'

const dictionaries: Array<{ code: string; dict: TranslationSchema }> = [
  { code: 'fr', dict: fr },
  { code: 'en', dict: en },
  { code: 'es', dict: es },
  { code: 'pt', dict: pt },
  { code: 'it', dict: itLocale },
  { code: 'de', dict: de },
]

type Leaf = { path: string; text: string }

function collect(value: unknown, path = '', leaves: Leaf[] = []): Leaf[] {
  if (typeof value === 'string') {
    leaves.push({ path, text: value })
    return leaves
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => collect(item, `${path}[${index}]`, leaves))
    return leaves
  }

  if (value !== null && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      collect(item, path === '' ? key : `${path}.${key}`, leaves)
    }
  }

  return leaves
}

const BANNED_BUZZWORDS = [
  'effortless',
  'elevate',
  'seamless',
  'game-changing',
  'game changing',
  'peace of mind',
  'showcase',
  'robust',
  'vibrant',
  'fleet',
  'dispatch',
]

const DASH_PATTERN = /[\u2013\u2014]/
const EMOJI_PATTERN = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\uFE0F/u
const APPLE_CLAIM_PATTERN = /\biOS\b|\bApp Store\b|\biPhone\b/

describe('six-locale dictionary completeness', () => {
  const englishPaths = collect(en)
    .map((leaf) => leaf.path)
    .sort()

  for (const { code, dict } of dictionaries) {
    it(`${code} has exactly the same keys as en`, () => {
      expect(
        collect(dict)
          .map((leaf) => leaf.path)
          .sort(),
      ).toEqual(englishPaths)
    })
  }

  for (const { code, dict } of dictionaries) {
    it(`${code} has no empty or untrimmed copy`, () => {
      for (const { path, text } of collect(dict)) {
        expect(text.trim(), `${code}.${path}`).not.toBe('')
        expect(text, `${code}.${path}`).toBe(text.trim())
      }
    })
  }
})

describe('copy honesty guardrails across every locale', () => {
  for (const { code, dict } of dictionaries) {
    it(`${code} copy has no dashes, emojis, iOS claims, or banned buzzwords`, () => {
      for (const { path, text } of collect(dict)) {
        expect(text, `${code}.${path} contains an en/em dash`).not.toMatch(
          DASH_PATTERN,
        )
        expect(text, `${code}.${path} contains an emoji`).not.toMatch(
          EMOJI_PATTERN,
        )
        expect(
          text,
          `${code}.${path} mentions an Apple platform`,
        ).not.toMatch(APPLE_CLAIM_PATTERN)

        for (const word of BANNED_BUZZWORDS) {
          expect(
            text.toLowerCase(),
            `${code}.${path} uses the banned buzzword "${word}"`,
          ).not.toContain(word)
        }
      }
    })
  }
})

describe('required policy structure', () => {
  for (const { code, dict } of dictionaries) {
    it(`${code} keeps the Google Play disclosures intact`, () => {
      expect(dict.home.faq.items).toHaveLength(5)
      expect(dict.home.howItWorks.steps).toHaveLength(4)
      expect(dict.home.privacyBand.pillars).toHaveLength(3)
      expect(dict.privacy.dataSafetyRows.map((row) => row.code)).toEqual([
        'USER_ACCOUNT',
        'NAME',
        'EMAIL',
        'ADDRESS',
        'USER_GENERATED_CONTENT',
        'DEVICE_ID',
      ])
      expect(dict.privacy.neverCollectItems).toHaveLength(3)
      expect(dict.privacy.legalSections).toHaveLength(4)
      expect(dict.deleteAccount.option1.steps).toHaveLength(3)
      expect(dict.deleteAccount.breakdown.permanentlyDeletedRows).toHaveLength(
        3,
      )
      expect(dict.terms.sections).toHaveLength(5)
      expect(dict.privacy.contactEmail).toBe('privacy@famiro.app')
    })
  }

  it('labels the Android permissions section in every locale', () => {
    for (const { code, dict } of dictionaries) {
      const permissions = dict.privacy.legalSections[2]

      expect(permissions.title.toLowerCase(), code).toMatch(
        /permission|autorisation|permisos|permissões|autorizzazioni|berechtigung/,
      )
      expect(permissions.body.toLowerCase(), code).toMatch(
        /camera|cámara|câmara|caméra|kamera|fotocamera/,
      )
    }
  })
})
