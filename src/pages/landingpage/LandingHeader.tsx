import { useEffect, useState } from "react";
import SignIn from "../../components/auth/SignIn";
import SignUp from "../../components/auth/SignUp";

type ModalType = "signin" | "signup" | null;

export default function LandingHeader() {
  const [open, setOpen] = useState<ModalType>(null);

  // optional global event trigger
  useEffect(() => {
    const openSignup = () => setOpen("signup");
    const openSignin = () => setOpen("signin");
    const closeAuth = () => setOpen(null);

    window.addEventListener("open-signup", openSignup);
    window.addEventListener("open-signin", openSignin);
    window.addEventListener("close-auth", closeAuth);

    return () => {
      window.removeEventListener("open-signup", openSignup);
      window.removeEventListener("open-signin", openSignin);
      window.removeEventListener("close-auth", closeAuth);
    };
  }, []);

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-gray-200 dark:border-white/10 bg-white/80 dark:bg-dark/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-3 md:px-10">
          {/* LOGO */}
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="Coinara" className="h-7 md:h-10" />
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setOpen("signup")}
              className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm text-white rounded-lg bg-primary hover:opacity-90"
            >
              Sign Up
            </button>

            <button
              onClick={() => setOpen("signin")}
              className="px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm border border-gray-300 dark:border-white/10 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5"
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      {/* ================= MODAL WRAPPER (FIXED UX) ================= */}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/60">
          <div className="relative w-full max-w-md">
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setOpen(null)}
              className="absolute text-gray-400 top-3 right-3 hover:text-white"
            >
              ✕
            </button>

            {/* CONTENT */}
            <div className="p-2 bg-white shadow-xl rounded-xl dark:bg-dark">
              {open === "signin" && <SignIn />}
              {open === "signup" && <SignUp />}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
