import { BrowserRouter } from "react-router-dom";
import { useState, useEffect } from "react";

import AppContent from "./AppContent";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;

    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <BrowserRouter>
      <AppContent
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        dark={dark}
        setDark={setDark}
      />
    </BrowserRouter>
  );
}
