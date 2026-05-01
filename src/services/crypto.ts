let lastCall = 0;
const CACHE_TIME = 30000; // 30s cache

let cachedData: any[] = [];

export async function getCryptoPrices() {
  const now = Date.now();

  // 🔥 return cached data if still valid
  if (cachedData.length && now - lastCall < CACHE_TIME) {
    return cachedData;
  }

  try {
    const res = await fetch(
      "/crypto/coins/markets?vs_currency=php&order=market_cap_desc&per_page=10&page=1&price_change_percentage=24h",
    );

    if (!res.ok) {
      if (res.status === 429) {
        console.warn("Rate limited (429) → using cache");
        return cachedData;
      }
      throw new Error("Failed to fetch crypto prices");
    }

    const data = await res.json();

    cachedData = data;
    lastCall = now;

    return data;
  } catch (err) {
    console.error("Crypto API error:", err);

    // fallback: return last known data
    return cachedData;
  }
}
