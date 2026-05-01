import { useEffect, useState } from "react";
import { getCryptoPrices } from "../services/crypto";

import WalletHeader from "../wallet/WalletHeader";
import TotalBalance from "../wallet/TotalBalance";
import WalletTransaction from "../wallet/WalletTransaction";

export default function Wallet() {
  const [data, setData] = useState<any[]>([]);

  const holdings: Record<string, number> = {
    bitcoin: 0.05,
    ethereum: 0.8,
    solana: 10,
    tether: 500,
  };

  useEffect(() => {
    async function load() {
      const prices = await getCryptoPrices();
      setData(prices || []);
    }

    load();
  }, []);

  const portfolio = data.map((coin) => {
    const amount = holdings[coin.id] || 0;

    return {
      ...coin,
      amount,
      value: amount * coin.current_price,
    };
  });

  const totalBalance = portfolio.reduce((sum, coin) => sum + coin.value, 0);

  return (
    <div className="p-6 space-y-6">
      <WalletHeader />
      <TotalBalance total={totalBalance} />
      <WalletTransaction transactions={[]} />
    </div>
  );
}
