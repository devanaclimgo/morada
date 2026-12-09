import { Check } from 'lucide-react';

export default function PreviewComposition() {
  return (
    <div className="animate-rise grid gap-3 sm:grid-cols-2">
      <div className="card-soft p-4">
        <p className="text-xs font-semibold tracking-wide uppercase opacity-60">
          Suas tarefas
        </p>
        <ul className="mt-3 space-y-2.5 text-sm">
          {[
            ['Limpar o banheiro', true],
            ['Tirar o lixo', false],
            ['Lavar a cozinha', false],
          ].map(([label, done]) => (
            <li key={String(label)} className="flex items-center gap-2.5">
              <span
                className={`flex size-4 items-center justify-center rounded-[6px] border ${
                  done
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'border-input'
                }`}
              >
                {done ? <Check className="size-3" /> : null}
              </span>
              <span
                className={done ? 'text-muted-foreground line-through' : ''}
              >
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card-soft p-4">
        <p className="text-xs font-semibold tracking-wide uppercase opacity-60">
          Próximas contas
        </p>
        <ul className="mt-3 space-y-3 text-sm">
          {[
            ['Energia', 'R$ 180,00', 'em 4 dias', 'bg-warning'],
            ['Água', 'R$ 95,00', 'em 8 dias', 'bg-primary'],
            ['Gás', 'R$ 60,00', 'em 15 dias', 'bg-primary'],
          ].map(([name, value, when, tone]) => (
            <li key={String(name)} className="flex items-center gap-2.5">
              <span className={`size-2 rounded-full ${tone}`} />
              <span className="min-w-0 flex-1 truncate">{name}</span>
              <span className="text-muted-foreground text-xs">{when}</span>
              <span className="font-semibold">{value}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card-soft p-4 sm:col-span-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold tracking-wide uppercase opacity-60">
            Lista de compras
          </p>
          <span className="text-muted-foreground text-xs">
            4 itens pendentes
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {['Leite', 'Detergente', 'Papel higiênico', 'Arroz'].map((item) => (
            <span
              key={item}
              className="bg-primary-soft text-primary-soft-foreground rounded-xl px-2.5 py-1"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
