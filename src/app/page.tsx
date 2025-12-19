import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center gap-10 px-6 py-24 text-center">
        {/* Heading */}
        <h1 className="text-4xl font-bold tracking-tight text-black dark:text-white sm:text-5xl">
          Rocket Learning <br />
          <span className="text-zinc-600 dark:text-zinc-400">
            Flight Management System
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          A secure flight booking and management platform with role-based access,
          real-time seat availability, and admin controls.
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/login"
            className="rounded-full bg-black px-6 py-3 text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-full border border-black/10 px-6 py-3 text-black transition hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
          >
            Register
          </Link>

          <Link
            href="/flights"
            className="rounded-full border border-black/10 px-6 py-3 text-black transition hover:bg-black/5 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
          >
            View Flights
          </Link>
        </div>

        {/* Footer note */}
        <p className="mt-10 text-sm text-zinc-500 dark:text-zinc-500">
          Built with Next.js, TypeScript, Tailwind CSS & JWT Authentication
        </p>
      </main>
    </div>
  );
}
