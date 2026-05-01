import { useEffect, useState, useRef } from "react";
import { getCryptoPrices } from "../../services/crypto";

export default function Portfolio() {
  const [data, setData] = useState<any[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);

  // ✅ FIX: browser-safe type (NO NodeJS)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const prices = await getCryptoPrices();
        setData(prices || []);
      } catch (err) {
        console.error("Crypto fetch error:", err);
      }
    }

    load();

    // clear existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(load, 30000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const sorted = [...data].sort(
    (a, b) => (b.total_volume || 0) - (a.total_volume || 0),
  );

  let top10 = sorted.slice(0, 10);

  const usdt = data.find((c) => c.symbol === "usdt");

  if (usdt && !top10.some((c) => c.symbol === "usdt")) {
    top10 = [...top10.slice(0, 9), usdt];
  }

  const visibleData = top10.slice(0, visibleCount);

  const isExpanded = visibleCount === 10;

  const toggleShow = () => {
    setVisibleCount(isExpanded ? 4 : 10);
  };

  return (
    <div className="p-6 text-gray-900 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md dark:text-gray-100">
      <h2 className="mb-4 text-lg font-semibold text-primary">
        Top Crypto for Trading (Today)
      </h2>

      {!data.length ? (
        <p className="text-gray-500">Loading portfolio...</p>
      ) : (
        <div className="space-y-3">
          {visibleData.map((coin) => {
            const change = coin.price_change_percentage_24h;

            return (
              <div
                key={coin.id}
                className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-white/10"
              >
                <div className="flex items-center gap-2">
                  <img src={coin.image} alt={coin.symbol} className="w-6 h-6" />
                  <span className="font-medium uppercase">{coin.symbol}</span>
                </div>

                <span className="font-medium">
                  ₱{coin.current_price.toLocaleString()}
                </span>

                <span
                  className={change >= 0 ? "text-green-400" : "text-red-400"}
                >
                  {change?.toFixed(2)}%
                </span>
              </div>
            );
          })}

          <button
            onClick={toggleShow}
            className="w-full mt-3 px-2 py-1.5 text-sm rounded-md 
            bg-gray-100 dark:bg-primary/10 
            text-gray-600 dark:text-primary 
            hover:bg-gray-200 dark:hover:bg-primary/20 
            transition"
          >
            {isExpanded ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </div>
  );
}
