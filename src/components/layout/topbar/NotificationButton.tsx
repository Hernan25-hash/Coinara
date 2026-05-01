import { useState } from "react";

export default function NotificationButton() {
  const [open, setOpen] = useState(false);

  const notifications = [
    { id: 1, message: "BTC price increased +2.4%" },
    { id: 2, message: "New deposit received ₱1,000" },
    { id: 3, message: "ETH reached your target price" },
  ];

  return (
    <div className="relative">
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="transition hover:opacity-80"
      >
        <img src="/images/bell.png" alt="Notifications" className="w-6 h-6" />
      </button>

      {/* DROPDOWN */}
      {open && (
        <div
          className="
            absolute top-full mt-4 right-0
            w-80 sm:w-96
            max-w-[calc(100vw-1rem)]
            rounded-xl
            border border-gray-200/70 dark:border-white/10
            bg-white/80 dark:bg-white/5
            backdrop-blur-md
            shadow-xl
            z-50 overflow-hidden
            translate-x-[30%]
          "
        >
          {/* HEADER */}
          <div className="p-4 border-b border-gray-200/70 dark:border-white/10">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
              Notifications
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Latest updates
            </p>
          </div>

          {/* LIST */}
          <div className="overflow-y-auto max-h-64">
            {notifications.length === 0 ? (
              <div className="p-4 text-sm text-gray-500 dark:text-gray-400">
                No notifications
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className="px-4 py-3 text-sm text-gray-700 transition cursor-pointer  dark:text-gray-300 hover:bg-gray-100/70 dark:hover:bg-white/5"
                >
                  {n.message}
                </div>
              ))
            )}
          </div>

          {/* FOOTER */}
          <div className="p-3 text-center border-t border-gray-200/70 dark:border-white/10">
            <button className="text-xs text-primary hover:underline">
              View all
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
