const http = require("http");
const https = require("https");

const CITIES = [
  // Asia
  { city: "Manila", country: "Philippines", region: "Asia", lat: 14.5995, lon: 120.9842 },
  { city: "Baguio", country: "Philippines", region: "Asia", lat: 16.4023, lon: 120.5960 },
  { city: "Cebu", country: "Philippines", region: "Asia", lat: 10.3157, lon: 123.8854 },
  { city: "Davao", country: "Philippines", region: "Asia", lat: 7.1907, lon: 125.4553 },
  { city: "Tagaytay", country: "Philippines", region: "Asia", lat: 14.1153, lon: 120.9621 },
  { city: "Tokyo", country: "Japan", region: "Asia", lat: 35.6762, lon: 139.6503 },
  { city: "Beijing", country: "China", region: "Asia", lat: 39.9042, lon: 116.4074 },
  { city: "Shanghai", country: "China", region: "Asia", lat: 31.2304, lon: 121.4737 },
  { city: "Seoul", country: "South Korea", region: "Asia", lat: 37.5665, lon: 126.9780 },
  { city: "Bangkok", country: "Thailand", region: "Asia", lat: 13.7563, lon: 100.5018 },
  { city: "Singapore", country: "Singapore", region: "Asia", lat: 1.3521, lon: 103.8198 },
  { city: "Kuala Lumpur", country: "Malaysia", region: "Asia", lat: 3.1390, lon: 101.6869 },
  { city: "Jakarta", country: "Indonesia", region: "Asia", lat: -6.2088, lon: 106.8456 },
  { city: "Mumbai", country: "India", region: "Asia", lat: 19.0760, lon: 72.8777 },
  { city: "Delhi", country: "India", region: "Asia", lat: 28.6139, lon: 77.2090 },
  { city: "Kathmandu", country: "Nepal", region: "Asia", lat: 27.7172, lon: 85.3240 },
  { city: "Ulaanbaatar", country: "Mongolia", region: "Asia", lat: 47.8864, lon: 106.9057 },
  { city: "Hanoi", country: "Vietnam", region: "Asia", lat: 21.0285, lon: 105.8542 },
  { city: "Taipei", country: "Taiwan", region: "Asia", lat: 25.0330, lon: 121.5654 },
  { city: "Colombo", country: "Sri Lanka", region: "Asia", lat: 6.9271, lon: 79.8612 },

  // Europe
  { city: "London", country: "United Kingdom", region: "Europe", lat: 51.5074, lon: -0.1278 },
  { city: "Paris", country: "France", region: "Europe", lat: 48.8566, lon: 2.3522 },
  { city: "Berlin", country: "Germany", region: "Europe", lat: 52.5200, lon: 13.4050 },
  { city: "Madrid", country: "Spain", region: "Europe", lat: 40.4168, lon: -3.7038 },
  { city: "Rome", country: "Italy", region: "Europe", lat: 41.9028, lon: 12.4964 },
  { city: "Moscow", country: "Russia", region: "Europe", lat: 55.7558, lon: 37.6173 },
  { city: "Stockholm", country: "Sweden", region: "Europe", lat: 59.3293, lon: 18.0686 },
  { city: "Oslo", country: "Norway", region: "Europe", lat: 59.9139, lon: 10.7522 },
  { city: "Helsinki", country: "Finland", region: "Europe", lat: 60.1699, lon: 24.9384 },
  { city: "Reykjavik", country: "Iceland", region: "Europe", lat: 64.1466, lon: -21.9426 },
  { city: "Athens", country: "Greece", region: "Europe", lat: 37.9838, lon: 23.7275 },
  { city: "Amsterdam", country: "Netherlands", region: "Europe", lat: 52.3676, lon: 4.9041 },
  { city: "Vienna", country: "Austria", region: "Europe", lat: 48.2082, lon: 16.3738 },
  { city: "Warsaw", country: "Poland", region: "Europe", lat: 52.2297, lon: 21.0122 },
  { city: "Zurich", country: "Switzerland", region: "Europe", lat: 47.3769, lon: 8.5417 },

  // Americas
  { city: "New York", country: "USA", region: "Americas", lat: 40.7128, lon: -74.0060 },
  { city: "Los Angeles", country: "USA", region: "Americas", lat: 34.0522, lon: -118.2437 },
  { city: "Chicago", country: "USA", region: "Americas", lat: 41.8781, lon: -87.6298 },
  { city: "Miami", country: "USA", region: "Americas", lat: 25.7617, lon: -80.1918 },
  { city: "Anchorage", country: "USA", region: "Americas", lat: 61.2181, lon: -149.9003 },
  { city: "Toronto", country: "Canada", region: "Americas", lat: 43.6532, lon: -79.3832 },
  { city: "Vancouver", country: "Canada", region: "Americas", lat: 49.2827, lon: -123.1207 },
  { city: "Mexico City", country: "Mexico", region: "Americas", lat: 19.4326, lon: -99.1332 },
  { city: "Sao Paulo", country: "Brazil", region: "Americas", lat: -23.5505, lon: -46.6333 },
  { city: "Buenos Aires", country: "Argentina", region: "Americas", lat: -34.6037, lon: -58.3816 },
  { city: "Lima", country: "Peru", region: "Americas", lat: -12.0464, lon: -77.0428 },
  { city: "Bogota", country: "Colombia", region: "Americas", lat: 4.7110, lon: -74.0721 },
  { city: "Santiago", country: "Chile", region: "Americas", lat: -33.4489, lon: -70.6693 },
  { city: "Caracas", country: "Venezuela", region: "Americas", lat: 10.4806, lon: -66.9036 },

  // Africa
  { city: "Cairo", country: "Egypt", region: "Africa", lat: 30.0444, lon: 31.2357 },
  { city: "Lagos", country: "Nigeria", region: "Africa", lat: 6.5244, lon: 3.3792 },
  { city: "Nairobi", country: "Kenya", region: "Africa", lat: -1.2921, lon: 36.8219 },
  { city: "Johannesburg", country: "South Africa", region: "Africa", lat: -26.2041, lon: 28.0473 },
  { city: "Cape Town", country: "South Africa", region: "Africa", lat: -33.9249, lon: 18.4241 },
  { city: "Casablanca", country: "Morocco", region: "Africa", lat: 33.5731, lon: -7.5898 },
  { city: "Addis Ababa", country: "Ethiopia", region: "Africa", lat: 9.0320, lon: 38.7469 },
  { city: "Accra", country: "Ghana", region: "Africa", lat: 5.6037, lon: -0.1870 },
  { city: "Tunis", country: "Tunisia", region: "Africa", lat: 36.8189, lon: 10.1658 },
  { city: "Khartoum", country: "Sudan", region: "Africa", lat: 15.5007, lon: 32.5599 },

  // Middle East
  { city: "Dubai", country: "UAE", region: "Middle East", lat: 25.2048, lon: 55.2708 },
  { city: "Riyadh", country: "Saudi Arabia", region: "Middle East", lat: 24.7136, lon: 46.6753 },
  { city: "Tehran", country: "Iran", region: "Middle East", lat: 35.6892, lon: 51.3890 },
  { city: "Istanbul", country: "Turkey", region: "Middle East", lat: 41.0082, lon: 28.9784 },
  { city: "Tel Aviv", country: "Israel", region: "Middle East", lat: 32.0853, lon: 34.7818 },
  { city: "Baghdad", country: "Iraq", region: "Middle East", lat: 33.3152, lon: 44.3661 },
  { city: "Muscat", country: "Oman", region: "Middle East", lat: 23.5880, lon: 58.3829 },

  // Oceania
  { city: "Sydney", country: "Australia", region: "Oceania", lat: -33.8688, lon: 151.2093 },
  { city: "Melbourne", country: "Australia", region: "Oceania", lat: -37.8136, lon: 144.9631 },
  { city: "Auckland", country: "New Zealand", region: "Oceania", lat: -36.8485, lon: 174.7633 },
  { city: "Brisbane", country: "Australia", region: "Oceania", lat: -27.4698, lon: 153.0251 },
  { city: "Perth", country: "Australia", region: "Oceania", lat: -31.9505, lon: 115.8605 },
];

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(e); }
      });
    }).on("error", reject);
  });
}

async function getWeatherForCity(city) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&temperature_unit=celsius`;
    const data = await fetchJSON(url);
    return {
      city: city.city,
      country: city.country,
      region: city.region,
      temperature: data.current.temperature_2m,
      feels_like: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      wind_speed: data.current.wind_speed_10m,
      weather_code: data.current.weather_code,
    };
  } catch {
    return null;
  }
}

function getQueryType(query) {
  const q = query.toLowerCase();
  if (q.includes("cool") || q.includes("cold")) return "coolest";
  if (q.includes("hot") || q.includes("warm")) return "hottest";
  if (q.includes("wind")) return "windiest";
  if (q.includes("humid")) return "most humid";
  return "coolest";
}

function filterByRegion(cities, region) {
  if (!region || region.toLowerCase() === "world" || region.toLowerCase() === "all") return cities;
  return cities.filter((c) => c.region.toLowerCase().includes(region.toLowerCase()) || c.country.toLowerCase().includes(region.toLowerCase()));
}

async function handleRequest(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");

  const url = new URL(req.url, `http://${req.headers.host}`);
  const query = url.searchParams.get("query") || "coolest";
  const region = url.searchParams.get("region") || "world";
  const top = parseInt(url.searchParams.get("top") || "3");

  if (url.pathname !== "/global-weather") {
    res.writeHead(404);
    return res.end(JSON.stringify({ error: "Not found. Use /global-weather" }));
  }

  const citiesToCheck = filterByRegion(CITIES, region);

  if (citiesToCheck.length === 0) {
    res.writeHead(400);
    return res.end(JSON.stringify({ error: "No cities found for that region." }));
  }

  const results = await Promise.all(citiesToCheck.map(getWeatherForCity));
  const valid = results.filter(Boolean);

  const queryType = getQueryType(query);
  let sorted;

  if (queryType === "coolest") sorted = valid.sort((a, b) => a.temperature - b.temperature);
  else if (queryType === "hottest") sorted = valid.sort((a, b) => b.temperature - a.temperature);
  else if (queryType === "windiest") sorted = valid.sort((a, b) => b.wind_speed - a.wind_speed);
  else if (queryType === "most humid") sorted = valid.sort((a, b) => b.humidity - a.humidity);

  const topCities = sorted.slice(0, top);

  res.writeHead(200);
  res.end(JSON.stringify({
    query,
    region: region || "world",
    query_type: queryType,
    results: topCities,
    total_cities_checked: valid.length,
  }));
}

const PORT = process.env.PORT || 3000;
http.createServer(handleRequest).listen(PORT, () => {
  console.log(`Skye Global Weather API running on port ${PORT}`);
});
