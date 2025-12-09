import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function GET() {
  try {
    const { text } = await generateText({
      model: openai("gpt-4-turbo"),
      prompt: `Generate 6 lifestyle fashion tips and guides in JSON format.
Each item should have: id, title, category, content (2-3 sentences), color (either "accent" or "primary").
Categories should be varied: Wardrobe, Styling, Sustainability, Accessories, Trends, Wellness.
Make content practical, actionable, and fashion-focused.
Format as JSON array with keys: id, title, category, content, color.
Only return valid JSON, no markdown.`,
    })

    const items = JSON.parse(text)

    return Response.json({
      items: items.map((item: any, idx: number) => ({
        ...item,
        id: `lifestyle-${idx}`,
        color: idx % 2 === 0 ? "accent" : "primary",
      })),
    })
  } catch (error) {
    console.error("Error generating lifestyle content:", error)
    return Response.json({
      items: [
        {
          id: "lifestyle-1",
          title: "Capsule Wardrobe Essentials",
          category: "Wardrobe",
          content:
            "Build your perfect minimalist wardrobe with 10 essential pieces that mix and match effortlessly. Focus on neutral colors, quality fabrics, and timeless silhouettes that work across seasons.",
          color: "accent",
        },
        {
          id: "lifestyle-2",
          title: "Accessorizing for Every Occasion",
          category: "Styling",
          content:
            "Master the art of accessorizing by understanding proportion and balance. A statement necklace works best with simple outfits, while delicate jewelry complements bold patterns.",
          color: "primary",
        },
        {
          id: "lifestyle-3",
          title: "Sustainable Fashion Choices",
          category: "Sustainability",
          content:
            "Make eco-conscious decisions without compromising style. Choose quality over quantity, support ethical brands, and explore vintage and secondhand fashion options.",
          color: "accent",
        },
        {
          id: "lifestyle-4",
          title: "Color Theory in Fashion",
          category: "Trends",
          content:
            "Understand color combinations that flatter your skin tone and create visual harmony. Learn about complementary colors, analogous palettes, and seasonal color trends.",
          color: "primary",
        },
        {
          id: "lifestyle-5",
          title: "Comfort Meets Style",
          category: "Wellness",
          content:
            "Fashion should never compromise comfort. Invest in breathable fabrics, proper fitting shoes, and clothing that allows freedom of movement for your active lifestyle.",
          color: "accent",
        },
        {
          id: "lifestyle-6",
          title: "Investment Pieces Worth Buying",
          category: "Wardrobe",
          content:
            "Identify timeless pieces that justify their price tag. Classic blazers, quality denim, leather bags, and neutral shoes are investments that last years and work with countless outfits.",
          color: "primary",
        },
      ],
    })
  }
}
