import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: Request) {
  try {
    const { title, category } = await request.json()

    if (!title || !category) {
      return Response.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      )
    }

    const { text } = await generateText({
      model: openai("gpt-4-turbo"),
      prompt: `Generate a fresh, practical lifestyle fashion tip for the following:
Title: ${title}
Category: ${category}

Create a 2-3 sentence tip that is actionable, specific, and fashion-focused. 
Make it different from typical advice and include practical steps or insights.
Only return the tip text, no additional formatting.`,
    })

    return Response.json({
      success: true,
      content: text.trim(),
    })
  } catch (error) {
    console.error("Error generating lifestyle content:", error)
    return Response.json(
      { success: false, error: "Failed to generate content" },
      { status: 500 }
    )
  }
}
