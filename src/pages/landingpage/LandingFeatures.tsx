export default function LandingFeatures() {
  return (
    <section className="px-4 pb-16 md:px-10">
      {/* container adds safe spacing from screen edges */}
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-6 md:grid-cols-3">
          {/* CARD 1 */}
          <div className="p-6 transition border rounded-xl border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md hover:scale-[1.02]">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              AI Trading
            </h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Automated buy/sell decisions powered by Cresco AI.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="p-6 transition border rounded-xl border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md hover:scale-[1.02]">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Portfolio Tracking
            </h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Monitor your crypto assets in real time.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="p-6 transition border rounded-xl border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md hover:scale-[1.02]">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Secure Wallet
            </h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Safe and reliable asset storage and transactions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
