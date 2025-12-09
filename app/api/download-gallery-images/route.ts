import { writeFile, mkdir } from "fs/promises"
import { join } from "path"
import { existsSync } from "fs"

const mockItems = [
  { name: "Classic Elegance", description: "Timeless fashion piece with sophisticated design.", tags: ["classic", "elegant"] },
  { name: "Modern Minimalist", description: "Contemporary style with clean lines.", tags: ["modern", "minimalist"] },
  { name: "Bold Statement", description: "Eye-catching design that makes a statement.", tags: ["bold", "trendy"] },
  { name: "Vintage Charm", description: "Retro-inspired piece with nostalgic appeal.", tags: ["vintage", "retro"] },
  { name: "Luxury Premium", description: "High-end fashion with premium materials.", tags: ["luxury", "exclusive"] },
  { name: "Street Style", description: "Urban fashion with contemporary edge.", tags: ["street", "urban"] },
  { name: "Bohemian Vibes", description: "Free-spirited design with artistic flair.", tags: ["bohemian", "artistic"] },
  { name: "Casual Comfort", description: "Comfortable everyday wear with style.", tags: ["casual", "comfortable"] },
  { name: "Avant-Garde", description: "Experimental design pushing boundaries.", tags: ["avant-garde", "bold"] },
  { name: "Romantic Elegance", description: "Delicate and feminine fashion piece.", tags: ["romantic", "feminine"] },
  { name: "Sporty Chic", description: "Athletic wear with fashionable style.", tags: ["sporty", "athletic"] },
  { name: "Eco-Conscious", description: "Sustainable fashion with awareness.", tags: ["eco-friendly", "sustainable"] },
  { name: "Glamorous Night", description: "Evening wear designed for special occasions.", tags: ["glamorous", "evening"] },
  { name: "Preppy Classic", description: "Traditional preppy style with timeless appeal.", tags: ["preppy", "classic"] },
  { name: "Edgy Rock", description: "Bold rock-inspired fashion statement.", tags: ["edgy", "rock"] },
  { name: "Ethereal Dreamy", description: "Soft and dreamy fashion with ethereal quality.", tags: ["ethereal", "dreamy"] },
  { name: "Power Suit", description: "Professional and confident fashion piece.", tags: ["professional", "power"] },
  { name: "Artistic Expression", description: "Creative fashion celebrating artistic vision.", tags: ["artistic", "creative"] },
  { name: "Nautical Inspired", description: "Ocean-themed fashion with maritime charm.", tags: ["nautical", "maritime"] },
  { name: "Futuristic Vision", description: "Forward-thinking design with modern aesthetics.", tags: ["futuristic", "modern"] },
]

async function downloadImage(url: string, filename: string, filepath: string): Promise<boolean> {
  try {
    console.log(`Downloading: ${filename}`)
    const response = await fetch(url)
    
    if (!response.ok) {
      console.error(`Failed to download ${filename}: ${response.statusText}`)
      return false
    }

    const buffer = await response.arrayBuffer()
    await writeFile(filepath, Buffer.from(buffer))
    console.log(`Saved: ${filename}`)
    return true
  } catch (error) {
    console.error(`Error downloading ${filename}:`, error)
    return false
  }
}

export async function POST(request: Request) {
  try {
    const imagesDir = join(process.cwd(), "public", "gallery-images")
    
    // Create directory if it doesn't exist
    if (!existsSync(imagesDir)) {
      await mkdir(imagesDir, { recursive: true })
      console.log(`Created directory: ${imagesDir}`)
    }

    // Generate images for all items
    const results = []
    for (let idx = 0; idx < mockItems.length; idx++) {
      const item = mockItems[idx]
      const imagePrompt = `fashion ${item.name}`
      
      try {
        console.log(`\n[${idx + 1}/${mockItems.length}] Generating image for: ${item.name}`)
        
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
          console.error(`API Error for ${item.name}:`, errorData)
          results.push({
            name: item.name,
            success: false,
            error: "API Error",
          })
          continue
        }

        const imageData = await response.json()
        const imageUrl = imageData.data?.[0]?.url

        if (!imageUrl) {
          console.error(`No image URL for ${item.name}`)
          results.push({
            name: item.name,
            success: false,
            error: "No image URL",
          })
          continue
        }

        // Download and save image
        const filename = `${idx + 1}-${item.name.toLowerCase().replace(/\s+/g, "-")}.png`
        const filepath = join(imagesDir, filename)
        
        const downloaded = await downloadImage(imageUrl, filename, filepath)
        
        results.push({
          name: item.name,
          success: downloaded,
          filename: downloaded ? filename : null,
          url: imageUrl,
        })

        // Delay between requests
        if (idx < mockItems.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 500))
        }
      } catch (error) {
        console.error(`Error processing ${item.name}:`, error)
        results.push({
          name: item.name,
          success: false,
          error: String(error),
        })
      }
    }

    const successCount = results.filter(r => r.success).length
    console.log(`\n✅ Download complete: ${successCount}/${mockItems.length} images saved`)

    return Response.json({
      success: true,
      message: `Downloaded ${successCount}/${mockItems.length} images`,
      directory: imagesDir,
      results,
    })
  } catch (error) {
    console.error("Error in download-gallery-images:", error)
    return Response.json(
      { success: false, error: String(error) },
      { status: 500 }
    )
  }
}
