export default function LandingReviews() {
  return (
    <section className="px-4 pb-16 md:px-10">
      <div className="max-w-6xl mx-auto">
        {/* TITLE */}
        <h2 className="mb-10 text-2xl font-semibold text-center text-gray-900 dark:text-white">
          What Users Say
        </h2>

        {/* REVIEWS GRID */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* REVIEW 1 */}
          <div className="p-6 transition border rounded-xl border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md hover:scale-[1.02]">
            <div className="text-yellow-400">★★★★★</div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              “Cresco AI helped me automate trading. Very smooth experience.”
            </p>
            <span className="block mt-4 text-xs text-gray-500">- Alex</span>
          </div>

          {/* REVIEW 2 */}
          <div className="p-6 transition border rounded-xl border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md hover:scale-[1.02]">
            <div className="text-yellow-400">★★★★★</div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              “Best crypto dashboard I’ve used so far.”
            </p>
            <span className="block mt-4 text-xs text-gray-500">- Maria</span>
          </div>

          {/* REVIEW 3 */}
          <div className="p-6 transition border rounded-xl border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md hover:scale-[1.02]">
            <div className="text-yellow-400">★★★★☆</div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              “Clean UI and very fast updates on prices.”
            </p>
            <span className="block mt-4 text-xs text-gray-500">- John</span>
          </div>
        </div>
      </div>
    </section>
  );
}
