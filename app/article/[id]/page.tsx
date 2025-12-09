"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Navigation from "@/components/navigation"
import { ArrowLeft, Share2, Bookmark, Clock, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface Article {
  id: string
  title: string
  description: string
  category: string
  image: string
  isPremium: boolean
  readTime: string
  content?: string
}

export default function ArticlePage() {
  const params = useParams()
  const articleId = params.id as string
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)
  const [bookmarked, setBookmarked] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await fetch("/api/featured-content")
        const articles = await response.json()
        const found = articles.find((a: Article) => a.id === articleId)
        if (found) {
          setArticle({
            ...found,
            content: getArticleContent(found.id),
          })
        }
      } catch (error) {
        console.error("Error fetching article:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [articleId])

  const getArticleContent = (id: string): string => {
    const contents: { [key: string]: string } = {
      "1": `Minimalism has long been a cornerstone of modern design, but its application to luxury fashion represents a paradigm shift in how we perceive elegance and sophistication.

The Rise of Minimalist Luxury

Contemporary designers are increasingly recognizing that true luxury lies not in excess, but in restraint. The minimalist movement in fashion emphasizes quality over quantity, craftsmanship over ornamentation, and timeless design over fleeting trends.

Key Characteristics

Clean lines form the foundation of minimalist fashion. These aren't merely aesthetic choices—they represent a philosophy of intentionality. Every seam, every fabric choice, and every silhouette serves a purpose. Neutral palettes of black, white, beige, and gray create a canvas upon which the wearer's personality can shine.

The Psychology of Simplicity

Psychologically, minimalist fashion appeals to our desire for clarity and order in an increasingly complex world. When we wear minimalist pieces, we're making a statement about our values: sophistication, confidence, and an appreciation for the finer details.

Designers Leading the Movement

Brands like The Row, Jil Sander, and Helmut Lang have pioneered this aesthetic, proving that minimalism can be just as luxurious and desirable as maximalist alternatives. Their collections demonstrate that a perfectly tailored blazer or a precisely cut dress can command attention without embellishment.

The Future of Fashion

As we move forward, the minimalist approach is becoming increasingly relevant. It's sustainable, timeless, and universally flattering. This isn't a trend that will fade—it's a fundamental shift in how we understand luxury and style.

Conclusion

Minimalist elegance represents the future of fashion. It's an approach that respects both the wearer and the environment, proving that sometimes, less truly is more.`,

      "2": `The fashion industry stands at a crossroads. As environmental concerns become increasingly urgent, designers and brands are reimagining their approach to production, materials, and consumption.

The Sustainable Revolution

2025 marks a turning point in fashion history. No longer is sustainability a niche concern—it's becoming mainstream. Major fashion houses are investing heavily in eco-friendly materials and ethical production methods.

Innovative Materials

The revolution begins with materials. Lab-grown leather, mushroom-based fabrics, and recycled ocean plastics are no longer experimental—they're becoming standard. These innovations prove that sustainability doesn't mean compromising on quality or aesthetics.

Ethical Production

Beyond materials, the focus has shifted to production methods. Fair wages, safe working conditions, and transparent supply chains are now expected by conscious consumers. Brands that embrace these practices are finding that ethics and profitability aren't mutually exclusive.

The Role of Technology

Artificial intelligence and blockchain technology are enabling unprecedented transparency. Consumers can now trace a garment from raw material to finished product, ensuring their purchases align with their values.

Designer Perspectives

Leading designers speak passionately about their commitment to sustainability. They view it not as a constraint, but as a creative challenge that pushes them to innovate and think differently about their craft.

The Consumer Impact

Sustainable fashion is reshaping consumer behavior. People are buying less but choosing better. Quality over quantity is becoming the norm, leading to wardrobes that last longer and bring more joy.

Looking Ahead

The sustainable fashion revolution isn't coming—it's here. Brands that adapt will thrive, while those that resist will find themselves increasingly irrelevant. The future of fashion is green, ethical, and beautiful.`,

      "3": `Street style has always been the truest expression of fashion. It's where trends are born, where individuality reigns, and where the most authentic style moments happen.

Global Fashion Capitals

From the bustling streets of Tokyo to the chic avenues of Paris, street style tells the story of how people around the world interpret fashion. Each city has its own aesthetic, its own rhythm, and its own fashion language.

Tokyo's Avant-Garde Spirit

Tokyo's street style is characterized by bold experimentation and fearless mixing of styles. Here, fashion rules are meant to be broken. Oversized silhouettes, unexpected color combinations, and eclectic accessories create a visual landscape that's constantly evolving.

Paris's Timeless Elegance

In contrast, Paris represents refined simplicity. The Parisian approach to street style emphasizes quality basics, perfect tailoring, and an almost effortless elegance. It's a masterclass in understatement.

New York's Urban Edge

New York brings an edge to street style. Here, fashion is about attitude and confidence. Bold statements, unexpected juxtapositions, and a willingness to take risks define the New York aesthetic.

Milan's Sophisticated Luxury

Milan's streets showcase a deep appreciation for craftsmanship and luxury. Italian style emphasizes quality fabrics, impeccable tailoring, and a sense of understated sophistication.

The Influence on High Fashion

Street style has become so influential that designers now look to the streets for inspiration. What starts as grassroots fashion often ends up on the runway, proving that the most important fashion moments happen outside the fashion houses.

The Democracy of Style

Street style represents the democratization of fashion. It shows that you don't need a designer label or a massive budget to be stylish. What matters is understanding your personal aesthetic and having the confidence to express it.

Conclusion

Street style is fashion in its purest form. It's authentic, diverse, and constantly evolving. By studying street style from around the world, we gain insight into how fashion truly works and what it means to have personal style.`,

      "4": `Designer collaborations have become one of the most exciting aspects of contemporary fashion. When creative minds come together, magic happens.

The Power of Collaboration

Collaborations between designers, brands, and artists push the boundaries of what's possible in fashion. They bring fresh perspectives, combine different aesthetics, and create something entirely new.

Iconic Partnerships

Some collaborations have become legendary. The partnership between Virgil Abloh and Louis Vuitton revolutionized luxury streetwear. Rei Kawakubo's collaborations with various brands have consistently challenged our understanding of fashion. These partnerships prove that collaboration can elevate both parties involved.

Cross-Industry Collaborations

The most interesting collaborations often happen across industries. When fashion designers work with artists, architects, or technologists, the results are often groundbreaking. These partnerships bring new ideas and perspectives to fashion.

The Business of Collaboration

From a business perspective, collaborations are incredibly successful. They generate buzz, attract new audiences, and create limited-edition pieces that become highly coveted. Collaborations have become a key strategy for brands looking to stay relevant and exciting.

Creative Synergy

What makes collaborations work is creative synergy. When designers share a vision and respect each other's work, the collaboration becomes more than the sum of its parts. It becomes a conversation between creative minds.

The Future of Fashion Partnerships

As fashion continues to evolve, collaborations will become even more important. They represent the future of design—a future where boundaries between disciplines blur and creativity knows no limits.

The Impact on Fashion Culture

Designer collaborations have fundamentally changed fashion culture. They've made fashion more democratic, more exciting, and more innovative. They've shown that the best ideas often come from unexpected partnerships.

Conclusion

Designer collaborations represent the cutting edge of fashion. They're where innovation happens, where boundaries are pushed, and where the future of fashion is being written.`,
    }

    return contents[id] || "Article content not available."
  }

  const handleRefreshContent = async () => {
    if (!article) return

    setRefreshing(true)
    try {
      const response = await fetch("/api/generate-article-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: article.title,
          category: article.category,
          description: article.description,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate content")
      }

      const data = await response.json()

      if (data.success && data.content) {
        setArticle({
          ...article,
          content: data.content,
        })
        toast({
          title: "Content Refreshed",
          description: "Article content has been updated with new AI-generated content.",
        })
      }
    } catch (error) {
      console.error("Error refreshing content:", error)
      toast({
        title: "Error",
        description: "Failed to refresh article content. Please try again.",
        variant: "destructive",
      })
    } finally {
      setRefreshing(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="space-y-8">
            <div className="h-12 bg-gradient-to-r from-accent/20 to-primary/20 rounded-lg animate-pulse"></div>
            <div className="h-96 bg-gradient-to-r from-accent/20 to-primary/20 rounded-xl animate-pulse"></div>
            <div className="space-y-4">
              <div className="h-6 bg-gradient-to-r from-accent/20 to-primary/20 rounded animate-pulse"></div>
              <div className="h-6 bg-gradient-to-r from-accent/20 to-primary/20 rounded animate-pulse w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-2xl font-light tracking-tight mb-4">Article not found</h1>
          <Link href="/" className="text-accent hover:underline">
            Return to home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />

      {/* Article Header */}
      <div className="border-b border-border/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 font-light"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-light tracking-widest text-accent uppercase">{article.category}</span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground font-light flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {article.readTime}
              </span>
              {article.isPremium && (
                <>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs font-light tracking-widest text-accent/70 uppercase">Premium</span>
                </>
              )}
            </div>

            <h1 className="text-4xl sm:text-5xl font-light tracking-tight elegant-text leading-tight">
              {article.title}
            </h1>

            <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
              {article.description}
            </p>

            <div className="flex items-center gap-4 pt-4 flex-wrap">
              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-light text-sm ${
                  bookmarked
                    ? "bg-accent/20 text-accent"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`} />
                {bookmarked ? "Bookmarked" : "Bookmark"}
              </button>

              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 text-muted-foreground hover:bg-secondary transition-all font-light text-sm">
                <Share2 className="w-4 h-4" />
                Share
              </button>

              <button
                onClick={handleRefreshContent}
                disabled={refreshing}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-all font-light text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
                {refreshing ? "Refreshing..." : "Refresh Content"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative overflow-hidden rounded-2xl aspect-video bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
          <img
            src={article.image || "/placeholder.svg"}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="prose prose-invert max-w-none">
          <div className="space-y-6 font-light leading-relaxed text-muted-foreground">
            {article.content?.split("\n\n").map((paragraph, index) => {
              // Check if this is a heading (all caps or ends with specific patterns)
              const isHeading =
                paragraph.length < 100 &&
                (paragraph === paragraph.toUpperCase() ||
                  paragraph.match(/^[A-Z][a-z\s]+$/) ||
                  paragraph.includes("The "))

              if (isHeading && index > 0) {
                return (
                  <h2 key={index} className="text-2xl font-light tracking-tight elegant-text mt-8 mb-4 text-foreground">
                    {paragraph}
                  </h2>
                )
              }

              return (
                <p key={index} className="text-base leading-relaxed">
                  {paragraph}
                </p>
              )
            })}
          </div>
        </div>

        {/* Article Footer */}
        <div className="mt-16 pt-8 border-t border-border/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-light mb-2">Share this article</p>
              <div className="flex gap-3">
                <button className="w-10 h-10 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors flex items-center justify-center text-muted-foreground hover:text-foreground">
                  𝕏
                </button>
                <button className="w-10 h-10 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors flex items-center justify-center text-muted-foreground hover:text-foreground">
                  f
                </button>
                <button className="w-10 h-10 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors flex items-center justify-center text-muted-foreground hover:text-foreground">
                  in
                </button>
              </div>
            </div>

            <button
              onClick={() => setBookmarked(!bookmarked)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all font-light ${
                bookmarked
                  ? "bg-accent/20 text-accent"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
              }`}
            >
              <Bookmark className={`w-5 h-5 ${bookmarked ? "fill-current" : ""}`} />
              {bookmarked ? "Bookmarked" : "Bookmark"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
