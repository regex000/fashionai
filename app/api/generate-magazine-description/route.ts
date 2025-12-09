import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

interface MagazineRequest {
  title: string
  region: string
  type: "free" | "paid"
}

export async function POST(request: Request) {
  try {
    const { title, region, type }: MagazineRequest = await request.json()

    if (!title || !region || !type) {
      return Response.json(
        { error: "Missing required fields: title, region, type" },
        { status: 400 }
      )
    }

    const prompt = `You are a fashion magazine expert. Generate a compelling, concise description for a fashion magazine with the following details:

Magazine Title: ${title}
Region: ${region}
Type: ${type === "free" ? "Free" : "Premium/Paid"}

Requirements:
- Write a 1-2 sentence description (max 150 characters)
- Make it engaging and highlight what makes this magazine unique
- Focus on the magazine's content, style, and target audience
- Use professional but accessible language

Generate ONLY the description text, nothing else.`

    const { text } = await generateText({
      model: openai("gpt-4-turbo"),
      prompt,
      temperature: 0.7,
    })

    return Response.json({
      success: true,
      description: text.trim(),
    })
  } catch (error) {
    console.error("Error generating magazine description:", error)
    return Response.json(
      {
        error: "Failed to generate magazine description",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
