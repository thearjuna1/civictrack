import Link from "next/link";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Report campus issues
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Track them until they are fixed.
        </p>
        <Link
          href="/login"
          className="inline-block mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition"
        >
          Report an issue
        </Link>
      </div>

      <div className="h-64 rounded-xl bg-blue-50 flex items-center justify-center text-6xl">
        🏫
      </div>
    </section>
  );
}