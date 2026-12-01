"use client";

import { StatusScreen } from "@/components/StatusScreen";
import { primaryButton, secondaryButton } from "@/components/ui";

// The 500 page for errors thrown inside a page.
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <StatusScreen code="500" title="Something went wrong" message="An unexpected error occurred.">
      <button type="button" onClick={() => retry()} className={primaryButton}>Try again</button>
      {/* a full reload is deliberate after an error */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className={secondaryButton}>Back to Home</a>
    </StatusScreen>
  );
}
