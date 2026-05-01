import { useState } from "react";

export default function TradePanel({
  coin,

  balance = 10000, // sample balance (PHP)
}: {
  coin: string;
  price: number;
  balance?: number;
}) {
  const [amount, setAmount] = useState("");

  const setPercent = (percent: number) => {
    const value = (balance * percent).toFixed(0);
    setAmount(value);
  };

  const handleStartAI = () => {
    if (!amount) return alert("Enter amount");

    alert(`🤖 Cresco AI executing trade for ₱${amount} in ${coin}`);
    setAmount("");
  };

  return (
    <div className="p-5 space-y-5 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
      {/* AI HEADER */}
      <div className="flex items-center gap-3">
        <img
          src="/images/Cresco AI.png"
          alt="Cresco AI"
          className="object-contain w-auto h-8"
        />

        <div>
          <h2 className="font-semibold text-primary">
            Cresco AI Trading Engine
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Automated asset execution system
          </p>
        </div>
      </div>

      {/* BALANCE */}
      <div className="p-3 rounded-lg bg-black/5 dark:bg-white/10">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Available Balance
        </p>
        <h3 className="text-lg font-semibold">₱{balance.toLocaleString()}</h3>
      </div>

      {/* PERCENT BUTTONS */}
      <div className="grid grid-cols-4 gap-2 text-xs">
        <button
          onClick={() => setPercent(0.2)}
          className="py-2 bg-gray-100 rounded-md dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20"
        >
          20%
        </button>
        <button
          onClick={() => setPercent(0.4)}
          className="py-2 bg-gray-100 rounded-md dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20"
        >
          40%
        </button>
        <button
          onClick={() => setPercent(0.8)}
          className="py-2 bg-gray-100 rounded-md dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20"
        >
          80%
        </button>
        <button
          onClick={() => setPercent(1)}
          className="py-2 text-white rounded-md bg-primary hover:opacity-90"
        >
          MAX
        </button>
      </div>

      {/* INPUT */}
      <div>
        <label className="text-sm text-gray-500 dark:text-gray-400">
          Enter Amount (PHP)
        </label>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          className="w-full px-3 py-2 mt-1 bg-white border border-gray-200 rounded-lg outline-none dark:border-white/10 dark:bg-white/5"
        />
      </div>

      {/* START BUTTON */}
      <button
        onClick={handleStartAI}
        className="flex items-center justify-center w-full gap-2 py-3 font-medium text-white transition rounded-lg bg-primary hover:opacity-90"
      >
        <img
          src="/images/Cresco AI.png"
          alt="Cresco AI"
          className="object-contain w-8 h-8"
        />
        Start Cresco AI Now
      </button>
    </div>
  );
}
