import { MOCK_GALLERIES } from "@/lib/mock-data"

export async function GET() {
  try {
    // Ensure all galleries have the category field
    const galleries = MOCK_GALLERIES.map((gallery) => ({
      ...gallery,
      category: gallery.category || "Fashion",
    }))
    return Response.json(galleries)
  } catch (error) {
    console.error("Error fetching galleries:", error)
    return Response.json([], { status: 500 })
  }
}
