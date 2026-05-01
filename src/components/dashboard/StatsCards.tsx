export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* BALANCE */}
      <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Account Balance
        </p>
        <h2 className="text-xl font-semibold mt-2 text-primary">₱12,450.32</h2>
      </div>

      {/* PROFIT */}
      <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Today's Profit
        </p>
        <h2 className="text-xl font-semibold mt-2 text-green-400">+5.23%</h2>
      </div>

      {/* ASSETS */}
      <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Active Assets
        </p>
        <h2 className="text-xl font-semibold mt-2 text-gray-900 dark:text-gray-100">
          8 Coins
        </h2>
      </div>

      {/* STATUS */}
      <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Account Status
        </p>
        <h2 className="text-xl font-semibold mt-2 text-primary">Verified</h2>
      </div>
    </div>
  );
}
