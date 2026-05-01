import TradeHeader from "../components/trade/TradeHeader";
import TradePanel from "../components/trade/TradePanel";
import TradeChartBox from "../components/trade/TradeChartBox";
import TradeTransaction from "../components/trade/TradeTransaction";

export default function Trade() {
  const selectedCoin = "BTC";
  const price = 4728891;

  return (
    <div className="w-full min-h-screen p-4 md:p-6 space-y-6 overflow-x-hidden">
      {/* HEADER */}
      <TradeHeader coin={selectedCoin} />

      {/* MAIN GRID (RESPONSIVE) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* CHART */}
        <div className="w-full lg:col-span-2">
          <TradeChartBox />
        </div>

        {/* PANEL */}
        <div className="w-full">
          <TradePanel coin={selectedCoin} price={price} />
        </div>
      </div>

      {/* TRANSACTION SECTION (FULL WIDTH ALWAYS) */}
      <div className="w-full overflow-x-auto">
        <TradeTransaction
          coin={selectedCoin}
          price={price}
          amount={5000}
          type="buy"
        />
      </div>
    </div>
  );
}
