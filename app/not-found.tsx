import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-800">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-stone-900">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-stone-600">
        The page you are looking for does not exist or was moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-900"
      >
        Back home
      </Link>
    </div>
  );
}
