export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-xl font-bold">CivicTrack</h2>
        <p className="text-gray-400 mt-2">
          Making civic engagement simpler and more transparent.
        </p>
        <p className="text-gray-500 text-sm mt-4">
          © {new Date().getFullYear()} CivicTrack. All rights reserved.
        </p>
      </div>
    </footer>
  );
}