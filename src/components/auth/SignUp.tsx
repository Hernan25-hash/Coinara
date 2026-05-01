export default function SignUp() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* CARD */}
      <div className="relative p-6 border border-gray-200 shadow-lg rounded-2xl dark:border-white/10 bg-white/80 dark:bg-dark/80 backdrop-blur-md">
        {/* CLOSE BUTTON (FIXED VISIBILITY) */}
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("close-auth"))}
          className="absolute z-50 flex items-center justify-center w-8 h-8 text-gray-500 rounded-full  top-3 right-3 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10"
        >
          ✕
        </button>

        {/* TITLE */}
        <h1 className="text-2xl font-semibold text-center text-gray-900 dark:text-white">
          Create Account
        </h1>

        <p className="mt-1 text-sm text-center text-gray-500 dark:text-gray-400">
          Start your crypto journey with Cresco AI
        </p>

        {/* FORM */}
        <form className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:border-white/10 dark:bg-white/5 dark:text-white focus:border-primary"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:border-white/10 dark:bg-white/5 dark:text-white focus:border-primary"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:border-white/10 dark:bg-white/5 dark:text-white focus:border-primary"
          />

          <button
            type="submit"
            className="w-full py-2 text-sm font-medium text-white transition rounded-lg bg-primary hover:opacity-90"
          >
            Sign Up
          </button>
        </form>

        {/* FOOTER LINK */}
        <p className="mt-4 text-sm text-center text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <button
            type="button"
            className="text-primary hover:underline"
            onClick={() => {
              window.dispatchEvent(new CustomEvent("open-signin"));
            }}
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}
