import { Bell, ChevronRight } from 'lucide-react';

export default function Row({
  icon: Icon,
  label,
  description,
  right,
  onClick,
}: {
  icon: typeof Bell;
  label: string;
  description?: string;
  right?: React.ReactNode;
  onClick?: () => void;
}) {
  const content = (
    <div className="flex items-center gap-3 px-5 py-3.5">
      <span className="bg-primary-soft text-primary-soft-foreground flex size-9 shrink-0 items-center justify-center rounded-xl">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{label}</span>
        {description ? (
          <span className="text-muted-foreground block truncate text-xs">
            {description}
          </span>
        ) : null}
      </span>
      {right ?? (
        <ChevronRight className="text-muted-foreground size-4 shrink-0" />
      )}
    </div>
  );
  if (onClick)
    return (
      <button
        onClick={onClick}
        className="press hover:bg-muted/60 w-full text-left transition-colors"
      >
        {content}
      </button>
    );
  return content;
}
