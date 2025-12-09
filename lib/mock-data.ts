export const MOCK_IMAGES = {
  featured: [
    "/luxury-fashion-week-runway.jpg",
    "/sustainable-fashion.png",
    "/street-style-fashion-trends.jpg",
    "/designer-haute-couture.jpg",
  ],
  galleries: [
    "/street-style-photography.jpg",
    "/runway-show-photography.jpg",
    "/fashion-designer-collection.jpg",
    "/seasonal-fashion-trends.jpg",
  ],
  magazines: [
    "/vogue-magazine-cover.jpg",
    "/harper-bazaar-magazine.jpg",
    "/fashion-magazine-layout.jpg",
    "/style-magazine-cover.jpg",
    "/international-fashion-magazine.jpg",
    "/luxury-fashion-publication.jpg",
  ],
}

export const MOCK_FEATURED_CONTENT = [
  {
    id: "1",
    title: "Minimalist Elegance: The New Fashion Standard",
    description:
      "Discover how minimalism is reshaping luxury fashion. From clean lines to neutral palettes, learn how contemporary designers are embracing simplicity as sophistication.",
    category: "Fashion Week",
    image: MOCK_IMAGES.featured[0],
    isPremium: false,
    readTime: "5 min",
  },
  {
    id: "2",
    title: "Sustainable Fashion Revolution 2025",
    description:
      "Explore the intersection of eco-conscious design and haute couture. Leading brands showcase innovative sustainable materials and ethical production methods.",
    category: "Lifestyle Fashion",
    image: MOCK_IMAGES.featured[1],
    isPremium: true,
    readTime: "8 min",
  },
  {
    id: "3",
    title: "Street Style Chronicles: Global Influencers",
    description:
      "Capturing the essence of everyday fashion across major cities. From Tokyo to Paris, witness how street style influences high fashion.",
    category: "Magazines",
    image: MOCK_IMAGES.featured[2],
    isPremium: false,
    readTime: "6 min",
  },
  {
    id: "4",
    title: "Designer Collaborations That Changed Fashion",
    description:
      "Uncover the most impactful designer partnerships of the decade. Exclusive interviews and behind-the-scenes stories from creative visionaries.",
    category: "Fashion Week",
    image: MOCK_IMAGES.featured[3],
    isPremium: true,
    readTime: "10 min",
  },
]

export const MOCK_GALLERIES = [
  {
    id: "gallery-1",
    title: "Street Style Masters",
    description: "Curated collection of urban fashion excellence",
    itemCount: 156,
    featured: MOCK_IMAGES.galleries[0],
    category: "Street Style",
  },
  {
    id: "gallery-2",
    title: "Runway Moments",
    description: "Iconic looks from global fashion weeks",
    itemCount: 234,
    featured: MOCK_IMAGES.galleries[1],
    category: "Runway",
  },
  {
    id: "gallery-3",
    title: "Designer Focus",
    description: "Intimate looks at emerging designer collections",
    itemCount: 89,
    featured: MOCK_IMAGES.galleries[2],
    category: "Designers",
  },
  {
    id: "gallery-4",
    title: "Seasonal Trends",
    description: "The hottest trends for every season",
    itemCount: 198,
    featured: MOCK_IMAGES.galleries[3],
    category: "Trends",
  },
]

export const MOCK_MAGAZINES = [
  {
    id: "mag-1",
    title: "Vogue International",
    region: "International",
    type: "paid",
    description: "Haute couture and runway trends from Paris Fashion Week",
    image: MOCK_IMAGES.magazines[0],
    price: 9.99,
  },
  {
    id: "mag-2",
    title: "Harper's Bazaar",
    region: "International",
    type: "paid",
    description: "Luxury lifestyle and exclusive designer interviews",
    image: MOCK_IMAGES.magazines[1],
    price: 8.99,
  },
  {
    id: "mag-3",
    title: "Fashion Week Daily",
    region: "International",
    type: "free",
    description: "Daily updates from the world's premier fashion events",
    image: MOCK_IMAGES.magazines[2],
    price: 0,
  },
]

export const MOCK_TRENDING = [
  {
    id: "trend-1",
    title: "Oversized Blazers Dominate 2025",
    category: "Trends",
    views: 12500,
    image: "/oversized-blazer-fashion.jpg",
  },
  {
    id: "trend-2",
    title: "Vintage Denim Revival",
    category: "Styles",
    views: 9800,
    image: "/vintage-denim-collection.jpg",
  },
  {
    id: "trend-3",
    title: "Maximalist Accessories",
    category: "Accessories",
    views: 8600,
    image: "/statement-accessories.jpg",
  },
]

export const MOCK_CATEGORIES = [
  {
    id: "cat-1",
    name: "Haute Couture",
    description: "Luxury high fashion",
    icon: "✨",
    count: 342,
  },
  {
    id: "cat-2",
    name: "Street Style",
    description: "Urban fashion trends",
    icon: "🌆",
    count: 567,
  },
  {
    id: "cat-3",
    name: "Runway",
    description: "Fashion week coverage",
    icon: "👗",
    count: 289,
  },
  {
    id: "cat-4",
    name: "Accessories",
    description: "Bags, jewelry, and more",
    icon: "💎",
    count: 445,
  },
]

export const MOCK_LIFESTYLE = [
  {
    id: "life-1",
    title: "Capsule Wardrobe Essentials",
    description: "Build your perfect minimalist wardrobe with 10 essential pieces",
    image: "/placeholder.svg?height=300&width=400",
    category: "Wardrobe",
  },
  {
    id: "life-2",
    title: "Accessorizing for Every Occasion",
    description: "Master the art of accessorizing with our complete guide",
    image: "/placeholder.svg?height=300&width=400",
    category: "Styling",
  },
  {
    id: "life-3",
    title: "Sustainable Fashion Choices",
    description: "Make eco-conscious decisions without compromising style",
    image: "/placeholder.svg?height=300&width=400",
    category: "Sustainability",
  },
]

export const PAYMENT_PLANS = [
  {
    id: "free",
    name: "Explore",
    price: 0,
    period: "Forever",
    features: [
      "Access to free magazines",
      "Basic fashion articles",
      "Gallery browsing",
      "Limited AI chatbot conversations (5/month)",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 9.99,
    period: "Monthly",
    features: [
      "All free features",
      "Unlimited premium articles",
      "Exclusive magazine access",
      "Unlimited AI chatbot",
      "Weather-based recommendations",
      "Personalized content",
    ],
    popular: true,
  },
  {
    id: "vip",
    name: "VIP",
    price: 24.99,
    period: "Monthly",
    features: [
      "All premium features",
      "Early access to new content",
      "Priority AI chatbot support",
      "Exclusive designer interviews",
      "Advanced style analysis",
      "Monthly fashion report",
    ],
  },
]
