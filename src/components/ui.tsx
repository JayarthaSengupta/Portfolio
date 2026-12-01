import Link from "next/link";
import { ArrowRight, Inbox } from "lucide-react";
import { Reveal } from "./Reveal";

export const container = "mx-auto w-full max-w-6xl px-4 sm:px-6";
export const card = "rounded-2xl border border-line bg-surface p-6";
const button = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors";
export const primaryButton = `${button} bg-accent text-on-accent hover:opacity-90`;
export const secondaryButton = `${button} border border-line hover:border-accent`;

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className={`${container} pt-16 pb-10`}>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-muted">{intro}</p>
    </header>
  );
}

// A homepage preview: the heading and the "View" link both open the full page.
export function Section({
  title, href, linkLabel, children,
}: { title: string; href?: string; linkLabel?: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-16 sm:py-20">
      <Reveal className={container}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {href ? <Link href={href} className="hover:text-accent">{title}</Link> : title}
          </h2>
          {href && (
            <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-accent">
              {linkLabel} <ArrowRight size={16} aria-hidden />
            </Link>
          )}
        </div>
        {children}
      </Reveal>
    </section>
  );
}

export function EmptyState({ title = "Nothing here yet", message = "Lorem ipsum dolor sit amet." }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-line p-8 text-center">
      <Inbox className="text-muted" aria-hidden />
      <p className="font-medium">{title}</p>
      <p className="text-sm text-muted">{message}</p>
    </div>
  );
}

export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-xl border border-dashed border-line bg-bg font-mono text-xs text-muted ${className}`}>
      {label}
    </div>
  );
}
