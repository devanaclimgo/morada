import { useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { iso, today, useMorada } from '../../lib/utils';

export default function NewBillDialog() {
  const { addBill } = useMorada();
  const { state } = useMorada();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState(iso(today()));
  const [payer, setPayer] = useState(state.members[0]?.id ?? 'm1');

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button className="press rounded-xl">
          <Plus className="size-4" /> Nova conta
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nova conta</DialogTitle>
          <DialogDescription>
            Registre uma conta da casa e o vencimento dela.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bill-title">Nome da conta</Label>
            <Input
              id="bill-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Energia"
              className="rounded-xl"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="bill-amount">Valor (R$)</Label>
              <Input
                id="bill-amount"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="180,00"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bill-due">Vencimento</Label>
              <Input
                id="bill-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="rounded-xl"
              />
            </div>
          </div>
          {state.mode === 'roommates' ? (
            <div className="space-y-2">
              <Label>Responsável pelo pagamento</Label>
              <Select
                value={payer}
                onValueChange={(value) => {
                  if (value !== null) {
                    setPayer(value);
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
          <Button
            className="press rounded-xl"
            onClick={() => {
              const value = Number(amount.replace(/\./g, '').replace(',', '.'));
              if (!title.trim() || !value) {
                toast.error('Informe o nome e o valor da conta.');
                return;
              }
              addBill({
                title: title.trim(),
                amount: value,
                dueDate,
                payer: state.mode === 'roommates' ? payer : null,
              });
              toast.success('Conta adicionada.');
              setTitle('');
              setAmount('');
              setOpen(false);
            }}
          >
            Salvar conta
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
