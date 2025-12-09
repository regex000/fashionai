export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const lat = searchParams.get("lat")
    const lon = searchParams.get("lon")

    if (!lat || !lon) {
      return Response.json({ error: "Missing coordinates" }, { status: 400 })
    }

    const apiKey = process.env.NEXT_PUBLIC_WEATHERAPI_KEY
    if (!apiKey) {
      console.error("WeatherAPI key not configured")
      return Response.json({ error: "Weather service not configured" }, { status: 500 })
    }

    // Call WeatherAPI.com current weather endpoint
    const weatherResponse = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}&aqi=yes`
    )

    if (!weatherResponse.ok) {
      const errorData = await weatherResponse.json()
      console.error("WeatherAPI error:", errorData)
      
      // Fallback to mock data if API fails
      return Response.json({
        location: "Your Location",
        temp: 22,
        condition: "Partly cloudy",
        humidity: 65,
        wind: 12,
        feelsLike: 20,
        lat,
        lon,
        isMockData: true,
      })
    }

    const weatherData = await weatherResponse.json()

    return Response.json({
      location: weatherData.location.name,
      region: weatherData.location.region,
      country: weatherData.location.country,
      temp: Math.round(weatherData.current.temp_c),
      tempF: Math.round(weatherData.current.temp_f),
      condition: weatherData.current.condition.text,
      conditionIcon: weatherData.current.condition.icon,
      humidity: weatherData.current.humidity,
      wind: Math.round(weatherData.current.wind_kph),
      windMph: Math.round(weatherData.current.wind_mph),
      windDir: weatherData.current.wind_dir,
      feelsLike: Math.round(weatherData.current.feelslike_c),
      feelsLikeF: Math.round(weatherData.current.feelslike_f),
      pressure: weatherData.current.pressure_mb,
      precip: weatherData.current.precip_mm,
      visibility: weatherData.current.vis_km,
      uv: weatherData.current.uv,
      cloud: weatherData.current.cloud,
      isDay: weatherData.current.is_day,
      lastUpdated: weatherData.current.last_updated,
      lat: weatherData.location.lat,
      lon: weatherData.location.lon,
      tzId: weatherData.location.tz_id,
      airQuality: weatherData.current.air_quality,
    })
  } catch (error) {
    console.error("Weather API error:", error)
    return Response.json({ error: "Failed to fetch weather" }, { status: 500 })
  }
}
