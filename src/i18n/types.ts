export const LOCALE_CODES = ['fr', 'en', 'es', 'pt', 'it', 'de'] as const

export type LocaleCode = (typeof LOCALE_CODES)[number]

export const DEFAULT_LOCALE: LocaleCode = 'en'

export const LOCALE_STORAGE_KEY = 'famiro-locale'

export function isLocaleCode(value: unknown): value is LocaleCode {
  return (
    typeof value === 'string' &&
    (LOCALE_CODES as readonly string[]).includes(value)
  )
}

export interface RouteMeta {
  title: string
  description: string
}

export interface MetaCopy {
  home: RouteMeta
  privacy: RouteMeta
  deleteAccount: RouteMeta
  terms: RouteMeta
  notFound: RouteMeta
}

export interface NavCopy {
  brandAriaLabel: string
  primaryNavLabel: string
  mobileNavLabel: string
  footerNavLabel: string
  legalNavLabel: string
  skipToContent: string
  howItWorks: string
  features: string
  privacy: string
  faq: string
  earlyAccessCta: string
  languageLabel: string
  themeToggleLight: string
  themeToggleDark: string
  openMenuLabel: string
  closeMenuLabel: string
}

export interface FooterCopy {
  tagline: string
  privacyLink: string
  deleteAccountLink: string
  termsLink: string
  contactLabel: string
  languageSectionLabel: string
  copyright: string
}

export interface CardCopy {
  title: string
  description: string
}

export interface PhoneMockupCopy {
  statusTime: string
  appTitle: string
  familyName: string
  rideTitle: string
  rideTime: string
  statusLabel: string
  pickupLabel: string
  pickupPlace: string
  destinationLabel: string
  destinationPlace: string
  noteLabel: string
  noteText: string
  primaryAction: string
  secondaryAction: string
}

export interface HeroCopy {
  badge: string
  headline: string
  subheadline: string
  primaryCta: string
  secondaryCta: string
  quietFacts: [string, string, string]
  floatingConfirmPill: string
  phoneMockup: PhoneMockupCopy
}

export interface NumberedStep {
  number: string
  title: string
  description: string
}

export interface HowItWorksCopy {
  heading: string
  subtitle: string
  steps: [NumberedStep, NumberedStep, NumberedStep, NumberedStep]
}

export interface HouseholdCardCopy extends CardCopy {
  chips: [string, string, string, string]
}

export interface RemindersCardCopy extends CardCopy {
  reminders: [string, string, string, string]
}

export interface HandoffCardCopy extends CardCopy {
  notification: string
  action: string
}

export interface WarmNotesCardCopy extends CardCopy {
  status: string
  note: string
}

export interface FeaturesBentoCopy {
  heading: string
  subtitle: string
  householdCard: HouseholdCardCopy
  remindersCard: RemindersCardCopy
  handoffCard: HandoffCardCopy
  warmNotesCard: WarmNotesCardCopy
}

export interface PrivacyBandCopy {
  heading: string
  subtitle: string
  pillars: [CardCopy, CardCopy, CardCopy]
  privacyCta: string
  deleteAccountCta: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqCopy {
  heading: string
  items: [FaqItem, FaqItem, FaqItem, FaqItem, FaqItem]
}

export interface EarlyAccessCopy {
  heading: string
  subtitle: string
  emailLabel: string
  emailPlaceholder: string
  emailAriaLabel: string
  submitCta: string
  submittingLabel: string
  successMessage: string
  errorInvalidEmail: string
  errorNetwork: string
  privacyNote: string
}

export interface HomeCopy {
  hero: HeroCopy
  frictionCards: [CardCopy, CardCopy, CardCopy]
  howItWorks: HowItWorksCopy
  featuresBento: FeaturesBentoCopy
  privacyBand: PrivacyBandCopy
  faq: FaqCopy
  earlyAccess: EarlyAccessCopy
}

export type DataSafetyCode =
  | 'USER_ACCOUNT'
  | 'NAME'
  | 'EMAIL'
  | 'ADDRESS'
  | 'USER_GENERATED_CONTENT'
  | 'DEVICE_ID'

export interface DataSafetyRow {
  code: DataSafetyCode
  dataType: string
  examples: string
  purpose: string
}

export interface RetentionSummary {
  encryption: string
  noSale: string
  retention: string
}

export interface LegalSection {
  title: string
  body: string
}

export interface DeleteCallout {
  heading: string
  body: string
  cta: string
}

export interface PrivacyCopy {
  badge: string
  heading: string
  lastUpdated: string
  intro: string
  dataSafetyHeading: string
  dataSafetyTableRegionLabel: string
  dataSafetyColumns: [string, string, string]
  dataSafetyRows: [
    DataSafetyRow,
    DataSafetyRow,
    DataSafetyRow,
    DataSafetyRow,
    DataSafetyRow,
    DataSafetyRow,
  ]
  retentionSummary: RetentionSummary
  neverCollectHeading: string
  neverCollectItems: [string, string, string]
  legalSections: [LegalSection, LegalSection, LegalSection, LegalSection]
  contactEmail: string
  deleteCallout: DeleteCallout
}

export interface DeletionStep {
  title: string
  detail: string
}

export interface DeleteOptionOneCopy {
  label: string
  heading: string
  steps: [DeletionStep, DeletionStep, DeletionStep]
  guarantee: string
}

export interface RoleOptionsCopy {
  unspecified: string
  parent: string
  child: string
}

export interface DeletionValidationErrors {
  email: string
  consent: string
  network: string
}

export interface DeleteOptionTwoCopy {
  label: string
  heading: string
  emailLabel: string
  emailPlaceholder: string
  familyNameLabel: string
  familyNamePlaceholder: string
  roleLabel: string
  roleOptions: RoleOptionsCopy
  confirmCheckboxLabel: string
  submitCta: string
  submittingLabel: string
  successMessage: string
  timelineNote: string
  validationErrors: DeletionValidationErrors
}

export interface BreakdownRow {
  category: string
  behavior: string
}

export interface DeletionBreakdownCopy {
  heading: string
  columns: [string, string]
  permanentlyDeletedRows: [BreakdownRow, BreakdownRow, BreakdownRow]
  creatorNoteHeading: string
  creatorNoteBody: string
}

export interface DeleteAccountCopy {
  badge: string
  heading: string
  intro: string
  option1: DeleteOptionOneCopy
  option2: DeleteOptionTwoCopy
  breakdown: DeletionBreakdownCopy
}

export interface TermsCopy {
  badge: string
  heading: string
  lastUpdated: string
  intro: string
  sections: [
    LegalSection,
    LegalSection,
    LegalSection,
    LegalSection,
    LegalSection,
  ]
}

export interface NotFoundCopy {
  codeLabel: string
  heading: string
  body: string
  backHomeCta: string
  privacyLink: string
  deleteAccountLink: string
}

export interface ErrorCopy {
  heading: string
  body: string
  reloadCta: string
}

export interface TranslationSchema {
  meta: MetaCopy
  nav: NavCopy
  footer: FooterCopy
  home: HomeCopy
  privacy: PrivacyCopy
  deleteAccount: DeleteAccountCopy
  terms: TermsCopy
  notFound: NotFoundCopy
  error: ErrorCopy
}
