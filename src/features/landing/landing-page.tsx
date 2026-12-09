import { Link } from '@tanstack/react-router';
import {
  Home,
  ListChecks,
  Receipt,
  ShoppingBasket,
  Wrench,
} from 'lucide-react';

import { Button } from '../../components/ui/button';
import PreviewComposition from './preview-composition';

const BENEFITS = [
  {
    icon: ListChecks,
    title: 'Tarefas da casa',
    text: 'Divida as tarefas, veja quem é responsável e redistribua a semana em um toque.',
  },
  {
    icon: Receipt,
    title: 'Contas',
    text: 'Acompanhe vencimentos, registre pagamentos e divida as despesas sem confusão.',
  },
  {
    icon: ShoppingBasket,
    title: 'Lista de compras',
    text: 'Uma lista compartilhada que todo mundo pode marcar direto do mercado.',
  },
  {
    icon: Wrench,
    title: 'Manutenção',
    text: 'Lembretes das trocas e revisões que sempre acabam esquecidas.',
  },
];

export default function Landing() {
  return (
    <div className="bg-background min-h-screen">
      <header className="border-border border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="bg-primary text-primary-foreground flex size-9 shrink-0 items-center justify-center rounded-xl">
              <Home className="size-4" />
            </span>
            <span className="text-lg font-bold">Morada</span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="ghost" className="press rounded-xl">
              <Link to="/entrar">Entrar</Link>
            </Button>
            <Button className="press rounded-xl">
              <Link to="/criar-conta">Criar conta</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-4 py-14 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="animate-rise">
              <h1 className="text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
                Uma casa mais organizada, sem complicação.
              </h1>
              <p className="text-muted-foreground mt-4 text-base sm:text-lg">
                O Morada reúne tarefas, contas, lista de compras e manutenção da
                casa em um só lugar — para quem mora com roommates ou sozinho.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="press rounded-xl">
                  <Link to="/criar-conta">Começar agora</Link>
                </Button>
              </div>
              <p className="text-muted-foreground mt-4 text-xs">
                Sem planilhas, sem lembretes soltos no grupo da casa.
              </p>
            </div>
            <PreviewComposition />
          </div>
        </section>

        <section className="border-border bg-card/60 border-y">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <h2 className="text-2xl font-bold">Tudo que a casa precisa</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((b) => (
                <div key={b.title} className="card-soft p-5">
                  <span className="bg-primary-soft text-primary-soft-foreground flex size-10 items-center justify-center rounded-2xl">
                    <b.icon className="size-5" />
                  </span>
                  <h3 className="mt-3 font-semibold">{b.title}</h3>
                  <p className="text-muted-foreground mt-1 text-sm">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Comece a organizar sua casa hoje
          </h2>
          <p className="text-muted-foreground mx-auto mt-3 max-w-md text-sm">
            Crie sua conta e leve tarefas, contas e compras da casa para um
            único lugar.
          </p>
          <div className="mt-6 flex justify-center">
            <Button size="lg" className="press rounded-xl">
              <Link to="/criar-conta">Criar conta</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-border border-t">
        <div className="text-muted-foreground mx-auto flex max-w-5xl items-center justify-between px-4 py-6 text-xs">
          <span>Morada</span>
          <Link to="/entrar" className="hover:text-foreground">
            Entrar
          </Link>
        </div>
      </footer>
    </div>
  );
}
