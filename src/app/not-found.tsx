import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <p className="text-7xl font-bold text-brand-700 mb-4">404</p>
      <h1 className="font-display text-2xl font-bold text-neutral-900 mb-2">Page Not Found</h1>
      <p className="text-neutral-500 mb-8 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist. Try exploring our insurance products.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/" className="rounded-btn bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 transition-colors">
          Go Home
        </Link>
        <Link href="/health-insurance" className="rounded-btn border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 transition-colors">
          Health Insurance
        </Link>
      </div>
    </div>
  );
}
