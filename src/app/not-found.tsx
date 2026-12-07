import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28 text-center">
      <p className="eyebrow text-clay-deep">404</p>
      <h1 className="mt-4 text-6xl text-green md:text-8xl">Page not found</h1>
      <p className="mx-auto mt-5 max-w-md text-ink-soft">The page you are looking for is not here. Perhaps one of our collections is what you need.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn btn-solid">Back to home</Link>
        <Link href="/collections" className="btn btn-line">Collections</Link>
      </div>
    </div>
  );
}
