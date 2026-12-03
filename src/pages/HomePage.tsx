import { EarlyAccessBanner } from '@/components/home/EarlyAccessBanner'
import { FaqAccordion } from '@/components/home/FaqAccordion'
import { FeatureBento } from '@/components/home/FeatureBento'
import { FrictionCards } from '@/components/home/FrictionCards'
import { HeroSection } from '@/components/home/HeroSection'
import { HowItWorks } from '@/components/home/HowItWorks'
import { PrivacyBand } from '@/components/home/PrivacyBand'
import { PageShell } from '@/components/layout/PageShell'

export function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <FrictionCards />
      <HowItWorks />
      <FeatureBento />
      <PrivacyBand />
      <FaqAccordion />
      <EarlyAccessBanner />
    </PageShell>
  )
}
