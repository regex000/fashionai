function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function generateImage(title: string, idx: number): Promise<string> {
  try {
    const imagePrompt = `fashion ${title}`
    console.log(`[${idx}] Generating image for: ${imagePrompt}`)

    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "dall-e-2",
        prompt: imagePrompt,
        n: 1,
        size: "512x512",
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error(`[${idx}] API Error:`, errorData)
      return `/placeholder.jpg`
    }

    const imageData = await response.json()
    const imageUrl = imageData.data?.[0]?.url
    console.log(`[${idx}] Image generated successfully`)
    return imageUrl || `/placeholder.jpg`
  } catch (error) {
    console.error(`Error generating image for item ${idx}:`, error)
    return `/placeholder.jpg`
  }
}

const mockItems = [
  { name: "Classic Elegance", description: "Timeless fashion piece with sophisticated design.", tags: ["classic", "elegant"], image: "/gallery-images/1-classic-elegance.png" },
  { name: "Modern Minimalist", description: "Contemporary style with clean lines.", tags: ["modern", "minimalist"], image: "/gallery-images/2-modern-minimalist.png" },
  { name: "Bold Statement", description: "Eye-catching design that makes a statement.", tags: ["bold", "trendy"], image: "/gallery-images/3-bold-statement.png" },
  { name: "Vintage Charm", description: "Retro-inspired piece with nostalgic appeal.", tags: ["vintage", "retro"], image: "/gallery-images/4-vintage-charm.png" },
  { name: "Luxury Premium", description: "High-end fashion with premium materials.", tags: ["luxury", "exclusive"], image: "/gallery-images/5-luxury-premium.png" },
  { name: "Street Style", description: "Urban fashion with contemporary edge.", tags: ["street", "urban"], image: "/gallery-images/6-street-style.png" },
  { name: "Bohemian Vibes", description: "Free-spirited design with artistic flair.", tags: ["bohemian", "artistic"], image: "/gallery-images/7-bohemian-vibes.png" },
  { name: "Casual Comfort", description: "Comfortable everyday wear with style.", tags: ["casual", "comfortable"], image: "/gallery-images/8-casual-comfort.png" },
  { name: "Avant-Garde", description: "Experimental design pushing boundaries.", tags: ["avant-garde", "bold"], image: "/gallery-images/9-avant-garde.png" },
  { name: "Romantic Elegance", description: "Delicate and feminine fashion piece.", tags: ["romantic", "feminine"], image: "/gallery-images/10-romantic-elegance.png" },
  { name: "Sporty Chic", description: "Athletic wear with fashionable style.", tags: ["sporty", "athletic"], image: "/gallery-images/11-sporty-chic.png" },
  { name: "Eco-Conscious", description: "Sustainable fashion with awareness.", tags: ["eco-friendly", "sustainable"], image: "/gallery-images/12-eco-conscious.png" },
  { name: "Glamorous Night", description: "Evening wear designed for special occasions.", tags: ["glamorous", "evening"], image: "/gallery-images/13-glamorous-night.png" },
  { name: "Preppy Classic", description: "Traditional preppy style with timeless appeal.", tags: ["preppy", "classic"], image: "/gallery-images/14-preppy-classic.png" },
  { name: "Edgy Rock", description: "Bold rock-inspired fashion statement.", tags: ["edgy", "rock"], image: "/gallery-images/15-edgy-rock.png" },
  { name: "Ethereal Dreamy", description: "Soft and dreamy fashion with ethereal quality.", tags: ["ethereal", "dreamy"], image: "/gallery-images/16-ethereal-dreamy.png" },
  { name: "Power Suit", description: "Professional and confident fashion piece.", tags: ["professional", "power"], image: "/gallery-images/17-power-suit.png" },
  { name: "Artistic Expression", description: "Creative fashion celebrating artistic vision.", tags: ["artistic", "creative"], image: "/gallery-images/18-artistic-expression.png" },
  { name: "Nautical Inspired", description: "Ocean-themed fashion with maritime charm.", tags: ["nautical", "maritime"], image: "/gallery-images/19-nautical-inspired.png" },
  { name: "Futuristic Vision", description: "Forward-thinking design with modern aesthetics.", tags: ["futuristic", "modern"], image: "/gallery-images/20-futuristic-vision.png" },
]

export async function POST(request: Request) {
  try {
    const { category, title, itemCount } = await request.json()

    if (!category || !title) {
      return Response.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Get mock items with local images
    const selectedItems = mockItems.slice(0, Math.min(itemCount || 12, 20))

    // Return items with local gallery images
    const items = selectedItems.map((item, idx) => ({
      id: `item-${idx}`,
      name: item.name,
      description: item.description,
      tags: item.tags,
      image: item.image || `/placeholder.jpg`,
    }))

    console.log(`Returning ${items.length} gallery items with local images`)
    return Response.json({ success: true, items })
  } catch (error) {
    console.error("Error in gallery items:", error)
    const items = mockItems.slice(0, 12).map((item, idx) => ({
      id: `item-${idx}`,
      name: item.name,
      description: item.description,
      tags: item.tags,
      image: item.image || `/placeholder.jpg`,
    }))
    return Response.json({ success: true, items })
  }
}

// Generate images in background without blocking the response
async function generateImagesInBackground(items: typeof mockItems) {
  try {
    for (let idx = 0; idx < items.length; idx++) {
      const item = items[idx]
      console.log(`[BG] Generating image ${idx + 1}/${items.length}: ${item.name}`)
      await generateImage(item.name, idx)
      
      // Delay between requests
      if (idx < items.length - 1) {
        await delay(500)
      }
    }
    console.log("[BG] All images generated successfully")
  } catch (error) {
    console.error("[BG] Error generating images in background:", error)
  }
}
