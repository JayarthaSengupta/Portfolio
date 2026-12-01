export function StatusScreen({ code, title, message, children }: {
  code: string; title: string; message: string; children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-accent">{code}</p>
      <h1 className="text-3xl ">{title}</h1>
      <p className="text-muted">{message}</p>
      <div className="flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}
