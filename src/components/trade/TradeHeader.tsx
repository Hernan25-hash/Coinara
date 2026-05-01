export default function TradeHeader({
  coin,
  userName = "Trader",
}: {
  coin: string;
  userName?: string;
}) {
  return (
    <div className="p-5 border border-gray-200 rounded-xl dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
      <div className="flex items-center justify-between">
        {/* LEFT: AI INFO */}
        <div className="flex items-center gap-3">
          <img
            src="/images/Cresco AI.png"
            alt="Cresco AI"
            className="object-contain w-auto h-8"
          />

          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Hello <span className="font-medium text-primary">{userName}</span>
              , I’m Cresco AI — currently monitoring{" "}
              <span className="font-medium uppercase text-primary">{coin}</span>{" "}
              and assisting your trades in real time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
