import {
  Dialog,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  DialogContent,
  DialogHeader,
  DialogFooter,
} from '../../components/ui/dialog';
import { Button } from '../../components/ui/button';
import { useMorada } from '../../lib/utils';
import { Shuffle } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function RedistributeDialog({ onDone }: { onDone: () => void }) {
  const { redistribute } = useMorada();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="outline" className="press rounded-xl">
          <Shuffle className="size-4" /> Redistribuir tarefas
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Redistribuir tarefas da semana?</DialogTitle>
          <DialogDescription>
            O Morada vai distribuir as tarefas aleatoriamente entre os moradores
            da casa.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="ghost"
            className="press rounded-xl"
            onClick={() => setOpen(false)}
          >
            Cancelar
          </Button>
          <Button
            className="press rounded-xl"
            onClick={() => {
              redistribute();
              setOpen(false);
              onDone();
              toast.success('Tarefas redistribuídas entre os moradores.');
            }}
          >
            Redistribuir
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
