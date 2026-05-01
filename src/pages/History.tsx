import { useMemo, useState } from "react";

export default function History() {
  const [search, setSearch] = useState("");

  // 🔥 fake data (replace with backend later)
  const transactions = [
    { id: 1, type: "buy", coin: "BTC", amount: 500, date: "2026-05-01" },
    { id: 2, type: "sell", coin: "ETH", amount: 200, date: "2026-04-30" },
    { id: 3, type: "deposit", coin: "PHP", amount: 1000, date: "2026-04-29" },
    { id: 4, type: "buy", coin: "SOL", amount: 800, date: "2026-04-28" },
    { id: 5, type: "sell", coin: "BTC", amount: 300, date: "2026-04-27" },
  ];

  const getColor = (type: string) => {
    if (type === "buy") return "text-green-500";
    if (type === "sell") return "text-red-500";
    return "text-primary";
  };

  const getLabel = (type: string) => {
    if (type === "buy") return "Bought";
    if (type === "sell") return "Sold";
    return "Deposit";
  };

  // 🔍 SEARCH FILTER
  const filtered = useMemo(() => {
    return transactions.filter((tx) =>
      `${tx.coin} ${tx.type} ${tx.date}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [search]);

  // 📊 SIMPLE STATS (for chart later)
  const stats = useMemo(() => {
    const map: Record<string, number> = {};

    transactions.forEach((tx) => {
      map[tx.date] = (map[tx.date] || 0) + tx.amount;
    });

    return Object.entries(map).map(([date, total]) => ({
      date,
      total,
    }));
  }, []);

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="p-5 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Transaction History
        </h1>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Track all your trading activity
        </p>
      </div>

      {/* SEARCH */}
      <div className="p-5 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
        <input
          type="text"
          placeholder="Search BTC, ETH, buy, sell..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 text-gray-900 bg-white border border-gray-200 rounded-lg outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
        />
      </div>

      {/* SIMPLE CHART (TEXT VERSION FOR NOW) */}
      <div className="p-5 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
        <h2 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
          Activity Overview
        </h2>

        <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
          {stats.map((s) => (
            <div key={s.date} className="flex justify-between">
              <span>{s.date}</span>
              <span>₱{s.total.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

      {/* LIST */}
      <div className="p-5 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
        <h2 className="mb-4 font-semibold text-gray-900 dark:text-white">
          Recent Transactions
        </h2>

        <div className="space-y-3">
          {filtered.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-white/10 last:border-none"
            >
              {/* LEFT */}
              <div className="flex flex-col">
                <span className="font-medium text-gray-900 dark:text-white">
                  {getLabel(tx.type)} {tx.coin}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {tx.date}
                </span>
              </div>

              {/* RIGHT */}
              <span className={`font-medium ${getColor(tx.type)}`}>
                {tx.type === "sell" ? "-" : "+"}₱{tx.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
