import { Receipt } from "lucide-react";
import { useMemo } from "react";
import { EmptyState } from "../../components/empty-state";
import type { Bill } from "../../lib/store";
import { parseISO, monthName, brl, useMorada } from "../../lib/utils";
import BillDetails from "./bill-details";
import NewBillDialog from "./new-bill";

export default function BillsPage() {
  const { state } = useMorada();

  const groups = useMemo(() => {
    const map = new Map<string, Bill[]>();
    [...state.bills]
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .forEach((b) => {
        const d = parseISO(b.dueDate);
        const key = `${monthName(d.getMonth())} de ${d.getFullYear()}`;
        map.set(key, [...(map.get(key) ?? []), b]);
      });
    return [...map.entries()];
  }, [state.bills]);

  const openTotal = state.bills
    .filter((b) => !b.paid)
    .reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="space-y-5">
      <header className="animate-rise grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold lg:text-3xl">Contas</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {openTotal > 0
              ? `${brl(openTotal)} em aberto`
              : 'Nenhuma conta em aberto.'}
          </p>
        </div>
        <NewBillDialog />
      </header>

      {groups.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {groups.map(([label, bills], i) => (
            <section
              key={label}
              className="card-soft animate-rise p-5"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <h2 className="text-muted-foreground mb-1 text-xs font-semibold tracking-wide uppercase">
                {label}
              </h2>
              <div className="divide-border divide-y">
                {bills.map((b) => (
                  <BillDetails key={b.id} bill={b} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="card-soft">
          <EmptyState
            icon={Receipt}
            title="Nenhuma conta por enquanto."
            description="Cadastre as contas da casa para acompanhar os vencimentos."
            action={<NewBillDialog />}
          />
        </div>
      )}
    </div>
  );
}
