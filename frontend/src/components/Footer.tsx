import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-blue-400">CivicTrack</h2>
            <p className="text-gray-400 mt-3 max-w-sm">
              Making civic engagement simpler, accessible, and more transparent.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-gray-400">
              <Link href="/" className="hover:text-white">Home</Link>
              <Link href="/dashboard" className="hover:text-white">Dashboard</Link>
              <Link href="/about" className="hover:text-white">About</Link>
              <Link href="/login" className="hover:text-white">Login</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Get Started</h3>
            <p className="text-gray-400 mb-4">
              Join CivicTrack and make your voice count.
            </p>
            <Link href="/login" className="inline-block bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition">
              Get Started
            </Link>
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-10">
          <a
            href="https://github.com/thearjuna1"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center font-bold hover:bg-blue-600"
          >
            GH
          </a>
          <a
            href="https://linkedin.com/in/arjun-badoni077"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center font-bold hover:bg-blue-600"
          >
            in
          </a>
        </div>

        <div className="border-t border-gray-800 mt-6 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} CivicTrack. All rights reserved.
        </div>
      </div>
    </footer>
  );
}