#!/usr/bin/env node

/**
 * Script to download all gallery images from DALL-E and store them locally
 * Usage: node scripts/download-images.js
 */

const fs = require("fs")
const path = require("path")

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

const OPENAI_API_KEY = process.env.OPENAI_API_KEY
const OUTPUT_DIR = path.join(__dirname, "..", "public", "gallery-images")

if (!OPENAI_API_KEY) {
  console.error("❌ Error: OPENAI_API_KEY environment variable not set")
  process.exit(1)
}

// Create output directory
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })
  console.log(`✅ Created directory: ${OUTPUT_DIR}`)
}

async function downloadImage(url, filename, filepath) {
  try {
    console.log(`⬇️  Downloading: ${filename}`)
    const response = await fetch(url)

    if (!response.ok) {
      console.error(`❌ Failed to download ${filename}: ${response.statusText}`)
      return false
    }

    const buffer = await response.arrayBuffer()
    fs.writeFileSync(filepath, Buffer.from(buffer))
    console.log(`✅ Saved: ${filename}`)
    return true
  } catch (error) {
    console.error(`❌ Error downloading ${filename}:`, error.message)
    return false
  }
}

async function generateAndDownloadImages() {
  console.log(`\n🎨 Starting to generate and download ${mockItems.length} gallery images...\n`)

  const results = []
  let successCount = 0

  for (let idx = 0; idx < mockItems.length; idx++) {
    const item = mockItems[idx]
    const imagePrompt = `fashion ${item.name}`

    try {
      console.log(`\n[${idx + 1}/${mockItems.length}] Generating image for: ${item.name}`)

      const response = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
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
        console.error(`❌ API Error for ${item.name}:`, errorData.error?.message || errorData)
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
        console.error(`❌ No image URL for ${item.name}`)
        results.push({
          name: item.name,
          success: false,
          error: "No image URL",
        })
        continue
      }

      // Download and save image
      const filename = `${idx + 1}-${item.name.toLowerCase().replace(/\s+/g, "-")}.png`
      const filepath = path.join(OUTPUT_DIR, filename)

      const downloaded = await downloadImage(imageUrl, filename, filepath)

      if (downloaded) {
        successCount++
        results.push({
          name: item.name,
          success: true,
          filename,
        })
      } else {
        results.push({
          name: item.name,
          success: false,
          error: "Download failed",
        })
      }

      // Delay between requests
      if (idx < mockItems.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 500))
      }
    } catch (error) {
      console.error(`❌ Error processing ${item.name}:`, error.message)
      results.push({
        name: item.name,
        success: false,
        error: error.message,
      })
    }
  }

  console.log(`\n${"=".repeat(60)}`)
  console.log(`✅ Download complete: ${successCount}/${mockItems.length} images saved`)
  console.log(`📁 Location: ${OUTPUT_DIR}`)
  console.log(`${"=".repeat(60)}\n`)

  // Print summary
  console.log("Summary:")
  results.forEach((result, idx) => {
    const status = result.success ? "✅" : "❌"
    console.log(`${status} ${idx + 1}. ${result.name}${result.filename ? ` → ${result.filename}` : ` (${result.error})`}`)
  })

  console.log(`\n✅ All images have been downloaded and stored in: ${OUTPUT_DIR}`)
}

generateAndDownloadImages().catch(error => {
  console.error("❌ Fatal error:", error)
  process.exit(1)
})
