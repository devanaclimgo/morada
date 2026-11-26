import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';

import { EmptyState } from '../../components/empty-state';
import { shiftDays, useMorada } from '../../lib/utils';
import groupLabel from './group-label';
import NewTaskDialog from './new-task-dialog';
import RedistributeDialog from './redistribute-dialog';
import TaskRow from './task-row';
import type { Task } from '../../lib/store';

export default function TasksPage() {
  const { state } = useMorada();
  const [shuffleKey, setShuffleKey] = useState(0);

  const groups = useMemo(() => {
    const horizon = shiftDays(30);
    const map = new Map<string, Task[]>();
    [...state.tasks]
      .filter((t) => t.date <= horizon)
      .sort((a, b) => a.date.localeCompare(b.date))
      .forEach((t) => {
        const key = groupLabel(t.date);
        map.set(key, [...(map.get(key) ?? []), t]);
      });
    return [...map.entries()];
  }, [state.tasks]);

  return (
    <div className="space-y-5">
      <header className="animate-rise grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold lg:text-3xl">Tarefas</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {state.mode === 'roommates'
              ? 'Divida as tarefas e acompanhe quem fez o quê.'
              : 'Acompanhe as tarefas da sua casa.'}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap justify-end gap-2">
          {state.mode === 'roommates' ? (
            <RedistributeDialog onDone={() => setShuffleKey((k) => k + 1)} />
          ) : null}
          <NewTaskDialog />
        </div>
      </header>

      {groups.length ? (
        <div key={shuffleKey} className="space-y-4">
          {groups.map(([label, tasks], i) => (
            <section
              key={label}
              className={`card-soft animate-rise p-5 ${shuffleKey ? 'animate-shuffle' : ''}`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <h2 className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">
                {label}
              </h2>
              <ul>
                {tasks.map((t) => (
                  <TaskRow key={t.id} task={t} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="card-soft">
          <EmptyState
            icon={Sparkles}
            title="Tudo limpo por aqui."
            description="Você não tem tarefas pendentes."
            action={<NewTaskDialog />}
          />
        </div>
      )}
    </div>
  );
}
