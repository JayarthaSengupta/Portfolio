// Swiss-grid section row: title left, content right.
export default function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-12">
      <h2 className="text-lg font-semibold md:col-span-4">{title}</h2>
      <div className="max-w-2xl text-muted md:col-span-8">{children}</div>
    </section>
  );
}
