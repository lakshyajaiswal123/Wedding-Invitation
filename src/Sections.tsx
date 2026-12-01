import { useEffect } from 'react'
import { FamilySection } from './components/FamilySection/FamilySection'
import { CoupleSection } from './components/CoupleSection/CoupleSection'
import { Gallery } from './components/Gallery/Gallery'
import { SaveTheDate } from './components/Countdown/SaveTheDate'
import { WeddingSection } from './components/WeddingSection/WeddingSection'
import { HaldiSection } from './components/HaldiSection/HaldiSection'
import { SangeetSection } from './components/SangeetSection/SangeetSection'
import { CeremonySection } from './components/CeremonySection/CeremonySection'
import { ReceptionSection } from './components/ReceptionSection/ReceptionSection'
import { FinalInvitation } from './components/Footer/FinalInvitation'

/**
 * Everything below the hero. Loaded as its own chunk while the invitation
 * cover is showing, so the first screen appears as fast as possible.
 * Story order: families → couple → gallery → date → celebration →
 * Haldi (10 Feb, morning) → Sangeet (10 Feb, evening) → ceremony → reception → blessings.
 */
export default function Sections({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
  }, [onReady])

  return (
    <>
      <FamilySection />
      <CoupleSection />
      <Gallery />
      <SaveTheDate />
      <WeddingSection />
      <HaldiSection />
      <SangeetSection />
      <CeremonySection />
      <ReceptionSection />
      <FinalInvitation />
    </>
  )
}
