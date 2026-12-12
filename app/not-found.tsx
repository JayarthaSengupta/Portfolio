import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col justify-center px-6 md:px-12">
      <h1 className="text-5xl font-semibold tracking-tight md:text-8xl">Error 404</h1>
      <p className="mt-4 text-muted">This page doesn't exist.</p>
      <h6 className="mt-2 text-muted">You seem to have wandered off the beaten path.</h6>
      <h6 className="mt-2 text-muted">The "Road less traveled" isn't always good</h6>
      <Link href="/" className="mt-8 underline underline-offset-4">Let's return back home</Link>
    </div>
  );
}
