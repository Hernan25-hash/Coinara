export default function UserHeader() {
  const userName = "John"; // 🔥 replace with real user data later

  return (
    <div className="p-5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md">
      <h1 className="text-2xl md:text-3xl font-semibold text-primary">
        Welcome back, {userName} 👋
      </h1>

      <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
        Your portfolio overview and recent activity
      </p>
    </div>
  );
}
