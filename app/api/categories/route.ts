import { MOCK_CATEGORIES } from "@/lib/mock-data"

export async function GET() {
  try {
    return Response.json(MOCK_CATEGORIES)
  } catch (error) {
    console.error("Error fetching categories:", error)
    return Response.json([], { status: 500 })
  }
}
