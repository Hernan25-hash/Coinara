import { Routes, Route, useLocation } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Trade from "./pages/Trade";
import Wallet from "./pages/Wallet";
import History from "./pages/History";
import Settings from "./pages/Settings";
import LandingPage from "./pages/LandingPage";

import Topbar from "./components/layout/Topbar";
import Sidebar from "./components/layout/Sidebar";
import MobileOverlay from "./components/layout/MobileOverlay";
import Footer from "./components/layout/Footer";

type Props = {
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  dark: boolean;
  setDark: (v: boolean) => void;
};

export default function AppContent({
  sidebarOpen,
  setSidebarOpen,
  dark,
  setDark,
}: Props) {
  const location = useLocation();

  const isLanding = location.pathname === "/";

  // 🟢 LANDING PAGE (NO LAYOUT)
  if (isLanding) {
    return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
      </Routes>
    );
  }

  // 🔵 APP LAYOUT (ALL OTHER ROUTES)
  return (
    <div className="flex flex-col min-h-screen text-black bg-white dark:bg-dark dark:text-white">
      {/* TOPBAR */}
      <Topbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="relative flex flex-1 pt-4 md:pt-6">
        {/* SIDEBAR */}
        <aside
          className={`
            fixed top-14 md:top-16 left-0
            h-[calc(100vh-3.5rem)] md:h-[calc(100vh-4rem)]
            w-64 z-40
            bg-white dark:bg-dark
            border-r border-black/10 dark:border-white/10
            p-4
            transform transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            md:translate-x-0
          `}
        >
          <Sidebar
            setSidebarOpen={setSidebarOpen}
            dark={dark}
            setDark={setDark}
          />
        </aside>

        {/* MOBILE OVERLAY */}
        <MobileOverlay
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* CONTENT */}
        <div className="flex flex-col flex-1 min-h-screen pt-16 ml-0 md:ml-64">
          <main className="flex-1 px-4 py-2 md:px-5 lg:px-8 md:py-3">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/trade" element={<Trade />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/history" element={<History />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>

          {/* FOOTER */}
          <Footer />
        </div>
      </div>
    </div>
  );
}
