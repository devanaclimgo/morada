import { Button } from '../../components/ui/button';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from '../../components/ui/dialog';
import type { Bill } from '../../lib/store';
import { dayMonth, dueLabel, brl, useMorada } from '../../lib/utils';
import statusBadge from "./status-badge";

export default function BillDetails({ bill }: { bill: Bill }) {
  const { state, toggleBillPaid, memberName } = useMorada();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <button className="press hover:bg-muted/60 flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{bill.title}</p>
            <p className="text-muted-foreground text-xs">
              {bill.paid
                ? `Paga em ${dayMonth(bill.paidAt ?? bill.dueDate)}`
                : dueLabel(bill.dueDate)}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="text-sm font-semibold">{brl(bill.amount)}</span>
            {statusBadge(bill)}
          </div>
        </button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{bill.title}</DialogTitle>
          <DialogDescription>
            Detalhes da conta e divisão entre os moradores.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-3xl font-bold">{brl(bill.amount)}</p>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Vencimento</dt>
              <dd className="font-medium">{dayMonth(bill.dueDate)}</dd>
            </div>
            {state.mode === 'roommates' ? (
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Responsável</dt>
                <dd className="font-medium">{memberName(bill.payer)}</dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Status</dt>
              <dd>{statusBadge(bill)}</dd>
            </div>
            {bill.paid && bill.paidAt ? (
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Data do pagamento</dt>
                <dd className="font-medium">{dayMonth(bill.paidAt)}</dd>
              </div>
            ) : null}
          </dl>

          {state.mode === 'roommates' && bill.split.length ? (
            <div className="bg-muted/60 rounded-2xl p-4">
              <p className="mb-2 text-xs font-semibold tracking-wide uppercase opacity-70">
                Divisão
              </p>
              <ul className="space-y-1.5 text-sm">
                {bill.split.map((s) => (
                  <li key={s.memberId} className="flex justify-between gap-4">
                    <span>{memberName(s.memberId)}</span>
                    <span className="font-medium">{brl(s.amount)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <DialogFooter>
          <Button
            className="press w-full rounded-xl"
            variant={bill.paid ? 'outline' : 'default'}
            onClick={() => {
              toggleBillPaid(bill.id);
              toast.success(
                bill.paid
                  ? 'Conta marcada como não paga.'
                  : 'Conta marcada como paga.',
              );
            }}
          >
            {bill.paid ? (
              'Desfazer pagamento'
            ) : (
              <>
                <Check className="size-4" /> Marcar como paga
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
