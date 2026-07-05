import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { HeroSection } from '@/components/sections/hero-section'
import { MasterclassesSection } from '@/components/sections/masterclasses-section'
import { AboutTrainerSection } from '@/components/sections/about-trainer-section'
import { WhyChooseSection } from '@/components/sections/why-choose-section'
import { GallerySection } from '@/components/sections/gallery-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { FinalCTASection } from '@/components/sections/final-cta-section'

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <MasterclassesSection />
        <AboutTrainerSection />
        <WhyChooseSection />
        <GallerySection />
        <TestimonialsSection />
        <FinalCTASection />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  )
}
