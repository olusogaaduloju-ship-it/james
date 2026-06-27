import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <div className="text-center z-10">
        <h1 className="text-6xl font-display font-medium text-primary mb-4 tracking-tight">404</h1>
        <p className="text-secondary mb-8">Page not found.</p>
        <Link href="/" className="bg-primary text-black px-6 py-3 rounded-full font-medium">
          Go Home
        </Link>
      </div>
    </div>
  );
}
