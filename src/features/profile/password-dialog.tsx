import { KeyRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DialogContent, DialogHeader, DialogFooter, Dialog, DialogTrigger, DialogTitle, DialogDescription } from "../../components/ui/dialog";
import { Label } from "../../components/ui/label";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function PasswordDialog() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="outline" className="press w-full rounded-xl sm:w-auto">
          <KeyRound className="size-4" /> Alterar senha
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Alterar senha</DialogTitle>
          <DialogDescription>
            Escolha uma senha com pelo menos 8 caracteres.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="senha-atual">Senha atual</Label>
            <Input
              id="senha-atual"
              type="password"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              placeholder="••••••••"
              className="rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="senha-nova">Nova senha</Label>
            <Input
              id="senha-nova"
              type="password"
              value={next}
              onChange={(e) => setNext(e.target.value)}
              placeholder="••••••••"
              className="rounded-xl"
            />
          </div>
        </div>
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
              if (next.length < 8) {
                toast.error(
                  'A nova senha precisa ter pelo menos 8 caracteres.',
                );
                return;
              }
              setOpen(false);
              setCurrent('');
              setNext('');
              toast.success('Senha alterada.');
            }}
          >
            Salvar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
