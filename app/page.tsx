import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CollectionsSection } from "@/components/collections-section"
import { ProductGrid } from "@/components/product-grid"
import { AboutSection } from "@/components/about-section"
import { LifestyleBanner } from "@/components/lifestyle-banner"
import { SustainabilitySection } from "@/components/sustainability-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { InstagramReels } from "@/components/instagram-reels"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <CollectionsSection />
      <ProductGrid />
      <LifestyleBanner />
      <AboutSection />
      <SustainabilitySection />
      <TestimonialsSection />
      <InstagramReels />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
