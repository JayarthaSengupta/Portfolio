"use client";

import "./globals.css";

// Last resort: replaces the whole document if the root layout itself fails.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center p-4 text-center">
        <title>Something went wrong</title>
        <main>
          <p className="font-mono text-accent">500</p>
          <h1 className="my-3 text-3xl font-semibold">Something went wrong</h1>
          <button type="button" onClick={() => retry()} className="rounded-full bg-accent px-5 py-2.5 text-on-accent">Try again</button>
        </main>
      </body>
    </html>
  );
}
