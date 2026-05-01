import { Link } from "react-router-dom";

export default function LandingHero() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
      <h1 className="text-3xl font-bold md:text-5xl">
        Smart Crypto Trading with{" "}
        <span className="text-primary">Cresco AI</span>
      </h1>

      <p className="max-w-2xl mt-4 text-gray-600 dark:text-gray-400">
        Automate your crypto trading strategies, track your portfolio, and grow
        your assets with our AI-powered trading engine.
      </p>

      <Link
        to="/dashboard"
        className="px-6 py-3 mt-6 font-medium text-white transition rounded-xl bg-primary hover:opacity-90"
      >
        Get Started
      </Link>
    </div>
  );
}
