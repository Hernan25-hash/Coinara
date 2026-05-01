export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 py-4 px-4 md:px-8 text-sm">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        {/* LEFT SIDE */}
        <p className="text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} Coinara. All rights reserved.
        </p>

        {/* RIGHT LINKS */}
        <div className="flex gap-5 text-gray-600 dark:text-gray-400">
          <span className="hover:text-black dark:hover:text-white cursor-pointer transition">
            Privacy
          </span>

          <span className="hover:text-black dark:hover:text-white cursor-pointer transition">
            Terms
          </span>

          <span className="hover:text-black dark:hover:text-white cursor-pointer transition">
            Support
          </span>
        </div>
      </div>
    </footer>
  );
}
