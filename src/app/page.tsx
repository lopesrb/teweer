export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Teweer</h1>
        <p className="text-xl text-gray-600 mb-8">
          Professional website templates for modern businesses.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/templates"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Browse Templates
          </a>
          <a
            href="/about"
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
          >
            Learn More
          </a>
        </div>
      </div>
    </main>
  );
}
