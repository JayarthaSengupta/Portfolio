// Swiss-grid section row: title left, content right.
export default function Row(
  { title, children, titleSpan = 5 }: {
    title: string;
    children: React.ReactNode;
    titleSpan?: 5 | 8;
  }
) {
  const spans = {
    5: ["md:col-span-5", "md:col-span-19"],
    8: ["md:col-span-8", "md:col-span-16"],
  };

  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-24">
      <h2 className={`text-lg font-semibold ${spans[titleSpan][0]}`}>
        {title}
      </h2>
      <div className={`max-w-[60rem] text-muted text-justify ${spans[titleSpan][1]}`}>
        {children}
      </div>
    </section>
  );
}
