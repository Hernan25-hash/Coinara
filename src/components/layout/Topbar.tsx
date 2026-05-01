import NotificationButton from "./topbar/NotificationButton";
import UserProfileButton from "./topbar/UserProfileButton";

export default function Topbar({
  sidebarOpen,
  setSidebarOpen,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 bg-white border-b h-14 md:h-16 md:px-8 border-black/10 dark:border-white/10 dark:bg-dark">
      {/* LOGO */}
      <div>
        <img
          src="/images/logo.png"
          alt="Coinara Logo"
          className="w-auto h-8 md:h-10"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">
        {/* NOTIFICATIONS (COMPONENT) */}
        <NotificationButton />

        {/* USER PROFILE (COMPONENT) */}
        <UserProfileButton />

        {/* MOBILE MENU */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="px-3 py-1 border rounded-lg md:hidden border-white/20"
        >
          ☰
        </button>
      </div>
    </header>
  );
}
