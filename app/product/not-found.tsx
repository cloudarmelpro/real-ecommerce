import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-bold">404</h1>
        <p className="text-gray-500">Page not found</p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium hover:text-blue-500"
        >
          <span className="text-lg">⟵</span>
          Back to home
        </Link>
      </div>
    </div>
  );
}
