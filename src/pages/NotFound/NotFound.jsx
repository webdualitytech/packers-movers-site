import React, { useState } from "react";

export default function NotFound() {
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-black text-gray-800 dark:text-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl text-center">
        <div className="inline-flex items-center justify-center rounded-2xl bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-5 py-3 shadow-lg">
          {/* compass icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-3"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="m14.94 6.34 2.72 2.72-3.54 7.78-7.78 3.54 3.54-7.78 5.06-6.26Z" />
            <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z" />
          </svg>
          <span className="font-semibold tracking-tight">Lost in transit?</span>
        </div>

        <h1 className="mt-6 text-5xl sm:text-6xl font-black tracking-tight">
          404
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-300">
          The page you’re looking for doesn’t exist or moved.
        </p>

        <div className="mt-8 mx-auto max-w-xl">
          <div className="flex gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search site…"
              className="flex-1 rounded-xl border border-gray-300 dark:border-white/15 bg-white/90 dark:bg-white/5 px-4 py-3 outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white"
            />
            <button
              onClick={() =>
                (window.location.href = `/search?q=${encodeURIComponent(
                  query
                )}`)
              }
              className="rounded-xl px-4 py-3 font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:opacity-90 transition"
            >
              Search
            </button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <a
              href="/"
              className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium border border-gray-300 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/10 transition"
            >
              Go Home
            </a>
            <a
              href="/support"
              className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:opacity-90 transition"
            >
              Visit Support
            </a>
          </div>
        </div>

        <p className="mt-8 text-xs text-gray-500 dark:text-gray-400">
          Error code: 404_NOT_FOUND
        </p>
      </div>
    </div>
  );
}
