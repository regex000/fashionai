import Navigation from "@/components/navigation"
import HeroMinimalist from "@/components/hero-minimalist"
import FeaturedCollection from "@/components/featured-collection"
import CuratedGalleries from "@/components/curated-galleries"
import CuratedCollections from "@/components/curated-collections"
import TrendingSection from "@/components/trending-section"
import AIChatbot from "@/components/ai-chatbot"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />
      <HeroMinimalist />
      <FeaturedCollection />
      <CuratedGalleries />
      <TrendingSection />
      <AIChatbot />
      <Footer />
    </div>
  )
}
