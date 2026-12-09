import {
  Dialog,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogContent,
  DialogFooter,
  DialogHeader,
} from '../../components/ui/dialog';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import type { Frequency } from '../../lib/store';
import { iso, today, FREQUENCY_LABEL, useMorada } from '../../lib/utils';

export default function NewTaskDialog() {
  const { state, addTask } = useMorada();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('weekly');
  const [assignee, setAssignee] = useState<string>(
    state.members[0]?.id ?? 'm1',
  );
  const [date, setDate] = useState(iso(today()));

  const submit = () => {
    if (!title.trim()) {
      toast.error('Dê um nome para a tarefa.');
      return;
    }
    addTask({
      title: title.trim(),
      frequency,
      assignee: state.mode === 'roommates' ? assignee : null,
      date,
      participants:
        state.mode === 'roommates' ? state.members.map((m) => m.id) : [],
    });
    toast.success('Tarefa criada.');
    setTitle('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button className="press rounded-xl">
          <Plus className="size-4" /> Nova tarefa
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nova tarefa</DialogTitle>
          <DialogDescription>
            Diga o que precisa ser feito e com que frequência.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="task-title">Nome da tarefa</Label>
            <Input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Limpar o banheiro"
              className="rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="task-date">Data</Label>
              <Input
                id="task-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label>Frequência</Label>
              <Select
                value={frequency}
                onValueChange={(value) => {
                  if (value !== null) {
                    setFrequency(value as Frequency);
                  }
                }}
              >
                <SelectTrigger className="rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(FREQUENCY_LABEL).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          {state.mode === 'roommates' ? (
            <div className="space-y-2">
              <Label>Responsável</Label>
              <Select
                value={assignee}
                onValueChange={(value) => {
                  if (value !== null) {
                    setAssignee(value);
                  }
                }}
              >
                <SelectTrigger className="rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {state.members.map((m) => (
                    <SelectItem key={m.id} value={m.id}>
                      {m.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-muted-foreground text-xs">
                Todos os moradores participam da divisão desta tarefa.
              </p>
            </div>
          ) : null}
        </div>
        <DialogFooter>
          <Button
            variant="ghost"
            className="press rounded-xl"
            onClick={() => setOpen(false)}
          >
            Cancelar
          </Button>
          <Button className="press rounded-xl" onClick={submit}>
            Criar tarefa
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
