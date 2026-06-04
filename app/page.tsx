import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Gallery } from '@/components/gallery'
import { Testimonials } from '@/components/testimonials'
import { Location } from '@/components/location'
import { FinalCta } from '@/components/final-cta'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <Location />
      <FinalCta />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
