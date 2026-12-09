import { Users } from 'lucide-react';

export function BigChoice({
  icon: Icon,
  title,
  description,
  onClick,
}: {
  icon: typeof Users;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="card-soft press hover:border-primary flex w-full items-start gap-4 p-5 text-left transition-colors"
    >
      <span className="bg-primary-soft text-primary-soft-foreground flex size-11 shrink-0 items-center justify-center rounded-2xl">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold">{title}</span>
        <span className="text-muted-foreground mt-0.5 block text-sm">
          {description}
        </span>
      </span>
    </button>
  );
}
