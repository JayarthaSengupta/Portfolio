"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-svh flex-col justify-center px-6 md:px-12">
      <h1 className="text-5xl font-semibold tracking-tight md:text-8xl">Something broke</h1>
      <p className="mt-4 text-muted">An unexpected error occurred.</p>
      <button onClick={reset} className="mt-8 self-start underline underline-offset-4">Try again</button>
    </div>
  );
}
