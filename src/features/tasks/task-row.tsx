import { Button } from '../../components/ui/button';
import { Checkbox } from '../../components/ui/checkbox';
import { Badge, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Task } from '../../lib/store';
import { FREQUENCY_LABEL, useMorada } from '../../lib/utils';

export default function TaskRow({ task }: { task: Task }) {
  const { state, toggleTask, removeTask } = useMorada();
  const assignee = state.members.find((m) => m.id === task.assignee);

  return (
    <li className="group hover:bg-muted/60 flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors">
      <Checkbox
        id={`t-${task.id}`}
        checked={task.done}
        className={task.done ? 'animate-pop' : ''}
        onCheckedChange={() => {
          toggleTask(task.id);
          if (!task.done) toast.success(`${task.title} concluída.`);
        }}
      />
      <label htmlFor={`t-${task.id}`} className="min-w-0 flex-1 cursor-pointer">
        <p
          className={`truncate text-sm font-medium ${
            task.done ? 'text-muted-foreground line-through' : 'text-foreground'
          }`}
        >
          {task.title}
        </p>
        <p className="text-muted-foreground text-xs">
          {state.mode === 'roommates'
            ? (assignee?.name ?? 'Sem responsável')
            : 'Você'}
          {task.frequency !== 'once'
            ? ` · ${FREQUENCY_LABEL[task.frequency]}`
            : ''}
        </p>
      </label>
      {task.done ? (
        <Badge className="bg-success text-success-foreground animate-pop shrink-0 rounded-lg">
          Concluída
        </Badge>
      ) : null}
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Excluir ${task.title}`}
        className="press text-muted-foreground hover:text-destructive size-8 shrink-0 rounded-lg opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
        onClick={() => {
          removeTask(task.id);
          toast.success('Tarefa excluída.');
        }}
      >
        <Trash2 className="size-4" />
      </Button>
    </li>
  );
}
