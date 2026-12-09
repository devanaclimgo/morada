export default function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="card-soft animate-rise overflow-hidden">
      <h2 className="text-muted-foreground border-border border-b px-5 py-3 text-xs font-semibold tracking-wide uppercase">
        {title}
      </h2>
      <div className="divide-border divide-y">{children}</div>
    </section>
  );
}
