export default function Activity() {
  return (
    <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
      <h2 className="text-primary font-semibold mb-4">Recent Activity</h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center text-gray-700 dark:text-gray-300">
          <span>✔ Bought BTC</span>
          <span className="text-green-400">+$500</span>
        </div>

        <div className="flex justify-between items-center text-gray-700 dark:text-gray-300">
          <span>✔ Sold ETH</span>
          <span className="text-red-400">-$200</span>
        </div>

        <div className="flex justify-between items-center text-gray-700 dark:text-gray-300">
          <span>✔ Deposit</span>
          <span className="text-primary">+$1,000</span>
        </div>
      </div>
    </div>
  );
}
