export default function WalletHeader() {
  return (
    <div className="p-5 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* TEXT SECTION */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            My Wallet
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Overview of your crypto assets
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex items-center gap-3">
          {/* DEPOSIT */}
          <button className="px-4 py-2 text-sm font-medium text-white transition-all bg-green-500 rounded-lg hover:bg-green-600">
            Deposit
          </button>

          {/* WITHDRAW */}
          <button className="px-4 py-2 text-sm font-medium text-white transition-all bg-red-500 rounded-lg hover:bg-red-600">
            Withdraw
          </button>
        </div>
      </div>
    </div>
  );
}
