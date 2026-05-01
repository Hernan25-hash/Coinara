import { Link } from "react-router-dom";

export default function SignUp() {
  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-br from-gray-50 to-white dark:from-dark dark:to-black">
      <div className="w-full max-w-md p-6 border border-gray-200 rounded-xl dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-md">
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
            className="w-full px-4 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
          />

          <button
            type="submit"
            className="w-full py-2 text-sm font-medium text-white transition rounded-lg bg-primary hover:opacity-90"
          >
            Sign Up
          </button>
        </form>

        {/* LINK */}
        <p className="mt-4 text-sm text-center text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <Link to="/signin" className="text-primary hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
