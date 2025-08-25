export default function Maintenance() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black text-gray-800 dark:text-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-2xl bg-white/70 dark:bg-white/5 backdrop-blur shadow-xl border border-gray-200/60 dark:border-white/10 p-8">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-900 text-white dark:bg-white dark:text-gray-900">
          {/* wrench icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M22 19.59 19.59 22l-6.3-6.29a7 7 0 0 1-8.81-9.9l3.54 3.54 2.83-2.83L7.3 3A7 7 0 0 1 17.9 11.1l4.1 4.1v4.39Z" />
          </svg>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-center">
          We’ll be back soon
        </h1>
        <p className="mt-3 text-center text-gray-600 dark:text-gray-300">
          We’re performing scheduled maintenance to keep things speedy and
          secure. Thanks for your patience.
        </p>

        {/* progress-ish bar */}
        <div className="mt-8">
          <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-gray-900 dark:bg-white"></div>
          </div>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 text-center">
            Hang tight—this won’t take long.
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium bg-gray-900 text-white hover:opacity-90 dark:bg-white dark:text-gray-900 transition"
          >
            Go to Home
          </a>
          <a
            href="https://www.webduality.in/"
            className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium border border-gray-300 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/10 transition"
          >
            Contact Support
          </a>
        </div>

        <p className="mt-6 text-xs text-center text-gray-500 dark:text-gray-400">
          Status: Maintenance window active · Code 503
        </p>
      </div>
    </div>
  );
}
