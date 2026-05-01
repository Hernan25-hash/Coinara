type Transaction = {
  id: string;
  type: "deposit" | "withdraw" | "buy" | "sell";
  amount: number;
  date: string;
  status?: "completed" | "pending" | "failed";
};

type Props = {
  transactions: Transaction[];
};

export default function WalletTransaction({ transactions }: Props) {
  return (
    <div className="p-5 space-y-4 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
      {/* HEADER */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Transactions
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Your latest wallet activity
        </p>
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-white/10 last:border-none"
          >
            {/* LEFT */}
            <div>
              <p className="font-medium text-gray-900 capitalize dark:text-white">
                {tx.type}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {tx.date}
              </p>
            </div>

            {/* RIGHT */}
            <div className="text-right">
              <p
                className={`font-semibold ${
                  tx.type === "deposit" || tx.type === "buy"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {tx.type === "deposit" || tx.type === "buy" ? "+" : "-"}₱
                {tx.amount.toLocaleString()}
              </p>

              {tx.status && (
                <p className="text-xs text-gray-500 capitalize dark:text-gray-400">
                  {tx.status}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
