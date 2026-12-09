import type { ListChecks } from 'lucide-react';

export default function SectionCard({
  title,
  icon: Icon,
  action,
  children,
}: {
  title: string;
  icon: typeof ListChecks;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="card-soft animate-rise flex flex-col p-5">
      <header className="mb-3 flex items-center justify-between gap-3">
        <h2 className="flex min-w-0 items-center gap-2 text-base font-bold">
          <span className="bg-primary-soft text-primary-soft-foreground flex size-8 shrink-0 items-center justify-center rounded-xl">
            <Icon className="size-4" />
          </span>
          <span className="truncate">{title}</span>
        </h2>
        {action}
      </header>
      {children}
    </section>
  );
}
