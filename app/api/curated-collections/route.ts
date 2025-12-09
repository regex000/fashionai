import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { curatedCollectionsMock } from "@/lib/curated-collections-mock"

interface CuratedCollection {
  id: string
  title: string
  description: string
  itemCount: number
  category: string
  featured: string
  color: string
  tags: string[]
  aiDescription?: string
}

async function generateCollectionDescription(
  title: string,
  category: string,
  itemCount: number
): Promise<string> {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return ""
    }

    // Try GPT-4-turbo first, fall back to GPT-3.5-turbo if needed
    let model = openai("gpt-4-turbo")
    
    try {
      const { text } = await generateText({
        model,
        prompt: `Generate a compelling, engaging description for a fashion collection with these details:
Title: ${title}
Category: ${category}
Item Count: ${itemCount}

Requirements:
- Write 2-3 sentences that are engaging and informative
- Highlight what makes this collection special
- Include fashion insights or trends
- Use professional but accessible language
- Make it inspiring and aspirational

Generate ONLY the description text, nothing else.`,
        temperature: 0.7,
      })

      return text.trim()
    } catch (gpt4Error: any) {
      // If GPT-4 fails, try GPT-3.5-turbo
      if (gpt4Error?.statusCode === 401 || gpt4Error?.code === "invalid_api_key") {
        console.log(`GPT-4 failed for ${title}, trying GPT-3.5-turbo`)
        const { text } = await generateText({
          model: openai("gpt-3.5-turbo"),
          prompt: `Generate a compelling, engaging description for a fashion collection with these details:
Title: ${title}
Category: ${category}
Item Count: ${itemCount}

Requirements:
- Write 2-3 sentences that are engaging and informative
- Highlight what makes this collection special
- Include fashion insights or trends
- Use professional but accessible language
- Make it inspiring and aspirational

Generate ONLY the description text, nothing else.`,
          temperature: 0.7,
        })
        return text.trim()
      }
      throw gpt4Error
    }
  } catch (error: any) {
    // Silently return empty string to use mock data
    return ""
  }
}

export async function GET() {
  try {
    // If no API key, return mock data immediately
    if (!process.env.OPENAI_API_KEY) {
      console.log("No OpenAI API key found, returning mock data")
      return Response.json({
        success: true,
        source: "mock",
        collections: curatedCollectionsMock,
      })
    }

    try {
      // Generate AI descriptions for each collection
      const collectionsWithAI: CuratedCollection[] = []
      let successCount = 0
      let failureCount = 0

      for (const collection of curatedCollectionsMock) {
        const aiDescription = await generateCollectionDescription(
          collection.title,
          collection.category,
          collection.itemCount
        )

        if (aiDescription) {
          successCount++
        } else {
          failureCount++
        }

        collectionsWithAI.push({
          ...collection,
          aiDescription: aiDescription || collection.aiDescription,
        })

        // Add small delay between requests to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 500))
      }

      // If we got at least some AI descriptions, return with AI source
      if (successCount > 0) {
        console.log(
          `Generated ${successCount} AI descriptions, ${failureCount} used mock`
        )
        return Response.json({
          success: true,
          source: "ai",
          collections: collectionsWithAI,
        })
      } else {
        // All failed, use mock
        console.log("All AI generations failed, using mock data")
        return Response.json({
          success: true,
          source: "mock",
          collections: curatedCollectionsMock,
        })
      }
    } catch (aiError) {
      console.error("AI generation error, falling back to mock data")
      return Response.json({
        success: true,
        source: "mock",
        collections: curatedCollectionsMock,
      })
    }
  } catch (error) {
    console.error("Error in curated collections:", error)
    return Response.json({
      success: true,
      source: "mock",
      collections: curatedCollectionsMock,
    })
  }
}

export async function POST(request: Request) {
  try {
    const { collectionId } = await request.json()

    if (!collectionId) {
      return Response.json(
        { success: false, error: "Missing collectionId" },
        { status: 400 }
      )
    }

    const collection = curatedCollectionsMock.find((c) => c.id === collectionId)

    if (!collection) {
      return Response.json(
        { success: false, error: "Collection not found" },
        { status: 404 }
      )
    }

    // Generate fresh description for this collection
    const aiDescription = await generateCollectionDescription(
      collection.title,
      collection.category,
      collection.itemCount
    )

    return Response.json({
      success: true,
      collection: {
        ...collection,
        aiDescription: aiDescription || collection.aiDescription,
      },
    })
  } catch (error) {
    console.error("Error fetching collection:", error)
    return Response.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    )
  }
}
