import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// 🔥 Cresco AI 8-hour processing simulation
const data = [
  { time: "Now", progress: 0, price: 4728891 },
  { time: "1H", progress: 12, price: 4742000 },
  { time: "2H", progress: 25, price: 4760000 },
  { time: "3H", progress: 38, price: 4735000 },
  { time: "4H", progress: 50, price: 4780000 },
  { time: "5H", progress: 63, price: 4805000 },
  { time: "6H", progress: 75, price: 4820000 },
  { time: "7H", progress: 88, price: 4850000 },
  { time: "8H", progress: 100, price: 4885000 },
];

export default function TradeChartBox() {
  return (
    <div className="w-full p-4 border border-gray-200 md:p-5 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
      {/* HEADER */}
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:gap-3">
        <img
          src="/images/Cresco AI.png"
          alt="Cresco AI"
          className="object-contain h-7 w-7 md:h-8 md:w-8"
        />

        <p className="text-xs leading-snug text-gray-500 md:text-sm dark:text-gray-400">
          AI is analyzing market movement • 8-hour prediction cycle
        </p>
      </div>

      {/* CHART */}
      <div className="w-full h-64 sm:h-72 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

            {/* X AXIS (smaller font on mobile) */}
            <XAxis dataKey="time" tick={{ fontSize: 10 }} interval={0} />

            {/* PROGRESS AXIS */}
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 10 }}
              tickFormatter={(v) => `${v}%`}
              width={35}
            />

            {/* PRICE AXIS */}
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fontSize: 10 }}
              tickFormatter={(v) => `₱${(v / 1000000).toFixed(1)}M`}
              width={50}
            />

            <Tooltip
              contentStyle={{
                fontSize: "12px",
                borderRadius: "8px",
              }}
              formatter={(value) => {
                if (typeof value !== "number") return ["₱0", "Price"];
                return [`₱${value.toLocaleString()}`, "Price"];
              }}
            />

            {/* AI PROCESS LINE */}
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="progress"
              stroke="#22c55e"
              strokeWidth={2}
              dot={false}
            />

            {/* PRICE LINE */}
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="price"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* FOOTER */}
      <div className="mt-3 text-[11px] md:text-xs text-gray-500 dark:text-gray-400">
        ⚡ Cresco AI is actively processing market signals • Live prediction
        mode
      </div>
    </div>
  );
}
