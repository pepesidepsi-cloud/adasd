import { SectionExposition } from "@/components/section-exposition"
import { SectionConflict } from "@/components/section-conflict"
import { SectionClimax } from "@/components/section-climax"
import { SectionProof } from "@/components/section-proof"
import { SectionQA } from "@/components/section-qa"
import { SectionFinale } from "@/components/section-finale"
import { ProgressBar } from "@/components/progress-bar"
import { Logo } from "@/components/logo"
import { SpaceBackground } from "@/components/space-background"

export default function Page() {
  return (
    <main className="relative text-foreground overflow-hidden">
      {/* Animated space canvas behind everything */}
      <SpaceBackground />

      {/* Fixed logo */}
      <Logo />

      {/* Side progress bar */}
      <ProgressBar />

      {/* Section dividers with gradient transitions */}
      <SectionExposition />

      <div className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

      <SectionConflict />

      <div className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

      <SectionClimax />

      <div className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

      <SectionProof />

      <div className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

      <SectionQA />

      <div className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <SectionFinale />
    </main>
  )
}
