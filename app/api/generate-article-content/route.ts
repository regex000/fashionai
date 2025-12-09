import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

interface ArticleRequest {
  title: string
  category: string
  description: string
}

export async function POST(request: Request) {
  try {
    const { title, category, description }: ArticleRequest = await request.json()

    if (!title || !category || !description) {
      return Response.json(
        { error: "Missing required fields: title, category, description" },
        { status: 400 }
      )
    }

    const prompt = `You are a professional fashion journalist and content writer. Generate a comprehensive, engaging article about the following topic.

Title: ${title}
Category: ${category}
Description: ${description}

Requirements:
- Write a detailed, well-structured article (800-1200 words)
- Include 4-5 main sections with clear headings
- Use professional but accessible language
- Make it engaging and informative
- Include insights and expert perspectives
- Format with clear paragraph breaks
- Each section should be separated by a blank line

Generate ONLY the article content, starting directly with the first paragraph. Do not include the title or any meta information.`

    const { text } = await generateText({
      model: openai("gpt-4-turbo"),
      prompt,
      temperature: 0.7,
    })

    return Response.json({
      success: true,
      content: text,
    })
  } catch (error) {
    console.error("Error generating article content:", error)
    return Response.json(
      {
        error: "Failed to generate article content",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
