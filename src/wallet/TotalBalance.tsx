type Props = {
  total: number;
};

export default function TotalBalance({ total }: Props) {
  return (
    <div className="p-5 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
      {/* LABEL */}
      <p className="text-sm text-gray-500 dark:text-gray-400">Total Balance</p>

      {/* VALUE */}
      <h2 className="mt-2 text-2xl font-semibold text-gray-900 dark:text-white">
        ₱{total.toLocaleString()}
      </h2>
    </div>
  );
}
