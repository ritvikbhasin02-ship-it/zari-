import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="text-6xl text-bottle">Page not found</h1>
      <p className="mt-4">The page you are looking for is not here.</p>
      <Link href="/" className="btn btn-solid mt-8">Back to home</Link>
    </div>
  );
}
