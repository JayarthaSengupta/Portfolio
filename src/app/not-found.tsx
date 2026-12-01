import type { Metadata } from "next";
import Link from "next/link";
import { StatusScreen } from "@/components/StatusScreen";
import { primaryButton } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <StatusScreen code="404" title="Page not found" message="This page does not exist or has moved.">
      <Link href="/" className={primaryButton}>Back to Home</Link>
    </StatusScreen>
  );
}
