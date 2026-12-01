import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col justify-center px-6 md:px-12">
      <h1 className="text-5xl font-semibold tracking-tight md:text-8xl">404</h1>
      <p className="mt-4 text-muted">This page doesn&apos;t exist.</p>
      <Link href="/" className="mt-8 underline underline-offset-4">Back home</Link>
    </div>
  );
}
