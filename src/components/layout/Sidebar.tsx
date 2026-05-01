import { NavLink } from "react-router-dom";

export default function Sidebar({
  setSidebarOpen,
  dark,
  setDark,
}: {
  setSidebarOpen: (v: boolean) => void;
  dark: boolean;
  setDark: (v: boolean) => void;
}) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 rounded-lg transition ${
      isActive
        ? "bg-primary/20 text-primary"
        : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
    }`;

  const handleClick = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="flex flex-col h-full text-gray-900 dark:text-gray-100">
      {/* ================= MENU ================= */}
      <div className="flex-1 space-y-4">
        <h2 className="font-semibold text-primary">Menu</h2>

        <nav className="space-y-1 text-sm">
          <NavLink to="dashboard" className={linkClass} onClick={handleClick}>
            Dashboard
          </NavLink>

          <NavLink to="/trade" className={linkClass} onClick={handleClick}>
            Trade
          </NavLink>

          <NavLink to="/wallet" className={linkClass} onClick={handleClick}>
            Wallet
          </NavLink>

          <NavLink to="/history" className={linkClass} onClick={handleClick}>
            History
          </NavLink>

          <NavLink to="/settings" className={linkClass} onClick={handleClick}>
            Settings
          </NavLink>
        </nav>
      </div>

      {/* ================= BOTTOM SECTION ================= */}
      <div className="pt-4 space-y-2 border-t border-black/10 dark:border-white/10">
        {/* Theme Toggle Button */}
        <button
          onClick={() => setDark(!dark)}
          className="flex items-center justify-center w-full gap-2 px-3 py-2 transition rounded-lg bg-primary/20 text-primary hover:bg-primary/30"
        >
          {dark ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </div>
    </div>
  );
}
