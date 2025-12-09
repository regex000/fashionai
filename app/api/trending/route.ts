const mockTrendingData = [
  {
    id: "trend-0",
    title: "Oversized Blazers Dominate Spring",
    description: "The oversized blazer continues to be a staple in modern fashion, offering both comfort and sophistication for any occasion.",
    category: "Trends",
    views: 12450,
    image: "/oversized-blazer-fashion.jpg",
  },
  {
    id: "trend-1",
    title: "Vintage Denim Revival",
    description: "Vintage and distressed denim makes a strong comeback this season, with high-waisted cuts and unique wash treatments leading the way.",
    category: "Styles",
    views: 9870,
    image: "/vintage-denim-collection.jpg",
  },
  {
    id: "trend-2",
    title: "Statement Accessories",
    description: "Bold, eye-catching accessories are taking center stage, from chunky chains to oversized sunglasses that make a fashion statement.",
    category: "Accessories",
    views: 8650,
    image: "/statement-accessories.jpg",
  },
  {
    id: "trend-3",
    title: "Sustainable Fashion Leaders",
    description: "Eco-conscious designers are reshaping the industry with innovative sustainable materials and ethical production practices.",
    category: "Designers",
    views: 7320,
    image: "/sustainable-fashion.png",
  },
]

export async function GET() {
  try {
    return Response.json(mockTrendingData)
  } catch (error) {
    console.error("Error in trending endpoint:", error)
    return Response.json(mockTrendingData)
  }
}
