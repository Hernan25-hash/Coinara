import { useState } from "react";

type Props = {
  coin: string;
  price: number;
  amount: number;
  type: "buy" | "sell";
  onClose?: () => void;
};

export default function TradeTransaction({
  coin,
  price,
  amount,
  type,
  onClose,
}: Props) {
  const [loading, setLoading] = useState(false);

  const cryptoAmount = amount / price;

  const handleExecute = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert(
        `🤖 Cresco AI EXECUTED ${type.toUpperCase()} ORDER: ₱${amount} ${coin}`,
      );
      onClose?.();
    }, 1200);
  };

  return (
    <div className="w-full border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden">
      {/* HEADER (desktop only) */}
      <div className="hidden md:grid grid-cols-5 gap-2 px-4 py-3 bg-white/40 dark:bg-white/5 text-xs text-gray-400 font-medium">
        <span>AI</span>
        <span>Asset</span>
        <span>Price</span>
        <span>Amount</span>
        <span>Receive</span>
      </div>

      {/* ROW */}
      <div className="p-4 md:p-0 md:grid md:grid-cols-5 gap-2 items-center text-sm border-t md:border-t-0 border-gray-200 dark:border-white/10">
        {/* AI */}
        <div className="flex items-center gap-2 mb-2 md:mb-0">
          <img
            src="/images/Cresco AI.png"
            alt="AI"
            className="h-6 w-6 object-contain"
          />
          <span className="text-primary font-medium">Cresco AI</span>
        </div>

        {/* ASSET */}
        <div className="flex justify-between md:block mb-2 md:mb-0">
          <span className="text-gray-400 md:hidden">Asset</span>
          <span className="uppercase font-medium text-gray-200">{coin}</span>
        </div>

        {/* PRICE */}
        <div className="flex justify-between md:block mb-2 md:mb-0">
          <span className="text-gray-400 md:hidden">Price</span>
          <span className="text-gray-300">₱{price.toLocaleString()}</span>
        </div>

        {/* AMOUNT */}
        <div className="flex justify-between md:block mb-2 md:mb-0">
          <span className="text-gray-400 md:hidden">Amount</span>
          <span className="text-gray-300">₱{amount.toLocaleString()}</span>
        </div>

        {/* RECEIVE + ACTION */}
        <div className="flex items-center justify-between md:block">
          <div className="flex justify-between md:block">
            <span className="text-gray-400 md:hidden">Receive</span>
            <span className="text-gray-300">
              {cryptoAmount.toFixed(6)} {coin}
            </span>
          </div>

          <button
            onClick={handleExecute}
            disabled={loading}
            className={`mt-2 md:mt-0 md:ml-3 px-3 py-1 rounded-md text-xs font-medium text-white transition ${
              type === "buy"
                ? "bg-green-500 hover:bg-green-600"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {loading ? "..." : "Execute"}
          </button>
        </div>
      </div>
    </div>
  );
}
