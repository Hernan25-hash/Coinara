import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// dummy portfolio data (replace with API later)
const data = [
  { name: "Mon", value: 4200 },
  { name: "Tue", value: 5100 },
  { name: "Wed", value: 4800 },
  { name: "Thu", value: 6200 },
  { name: "Fri", value: 5900 },
  { name: "Sat", value: 7100 },
  { name: "Sun", value: 8450 },
];

export default function ChartBox() {
  return (
    <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
      {/* HEADER */}
      <div className="mb-4">
        <h2 className="text-primary font-semibold">Portfolio Chart</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Weekly performance overview
        </p>
      </div>

      {/* CHART */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
