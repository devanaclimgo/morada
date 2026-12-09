import { useState } from "react";
import { toast } from 'sonner';

import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useMorada } from '../../lib/utils';
import { ArrowLeft, Home, Users, UserIcon, Plus, Link2, KeyRound } from "lucide-react";
import { BigChoice } from "./big-choice";

type Step = 'mode' | 'house' | 'create' | 'join';

export default function Onboarding() {
  const { state, update } = useMorada();
  const [step, setStep] = useState<Step>('mode');
  const [houseName, setHouseName] = useState('');
  const [people, setPeople] = useState('3');
  const [code, setCode] = useState('');

  const finish = (patch: Parameters<typeof update>[0]) => {
    update({ ...patch, onboarded: true });
  };

  return (
    <div className="bg-background flex min-h-screen flex-col items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center gap-2">
          {step !== 'mode' ? (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Voltar"
              className="press rounded-xl"
              onClick={() => setStep(step === 'house' ? 'mode' : 'house')}
            >
              <ArrowLeft className="size-4" />
            </Button>
          ) : null}
          <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-xl">
            <Home className="size-4" />
          </span>
          <span className="text-lg font-bold">Morada</span>
        </div>

        {step === 'mode' ? (
          <div className="animate-rise space-y-4">
            <div>
              <h1 className="text-2xl font-bold">Como você mora?</h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Isso ajuda o Morada a se ajustar à sua rotina.
              </p>
            </div>
            <BigChoice
              icon={Users}
              title="Moro com outras pessoas"
              description="Organize sua casa junto com seus roommates."
              onClick={() => {
                update({ mode: 'roommates' });
                setStep('house');
              }}
            />
            <BigChoice
              icon={UserIcon}
              title="Moro sozinho(a)"
              description="Organize suas tarefas, contas e compras."
              onClick={() =>
                finish({
                  mode: 'solo',
                  houseName: null,
                  members: [{ id: 'm1', name: state.profile.name }],
                })
              }
            />
          </div>
        ) : null}

        {step === 'house' ? (
          <div className="animate-rise space-y-4">
            <div>
              <h1 className="text-2xl font-bold">
                Você já tem uma casa no Morada?
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Crie uma casa nova ou entre em uma casa existente.
              </p>
            </div>
            <BigChoice
              icon={Plus}
              title="Criar uma casa"
              description="Você convida os moradores depois."
              onClick={() => setStep('create')}
            />
            <BigChoice
              icon={Link2}
              title="Entrar em uma casa"
              description="Use um código ou link de convite."
              onClick={() => setStep('join')}
            />
          </div>
        ) : null}

        {step === 'create' ? (
          <form
            className="card-soft animate-rise space-y-4 p-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (!houseName.trim()) {
                toast.error('Dê um nome para a casa.');
                return;
              }
              const total = Math.max(1, Math.min(8, Number(people) || 1));
              const names = [
                'Ana',
                'Maria',
                'João',
                'Bruno',
                'Clara',
                'Léo',
                'Bia',
                'Rafa',
              ];
              const members = Array.from({ length: total }, (_, i) =>
                i === 0
                  ? { id: 'm1', name: state.profile.name }
                  : { id: `m${i + 1}`, name: names[i] ?? `Morador ${i + 1}` },
              );
              finish({
                mode: 'roommates',
                houseName: houseName.trim(),
                members,
              });
              toast.success('Casa criada. Bem-vindo ao Morada!');
            }}
          >
            <h1 className="text-xl font-bold">Criar casa</h1>
            <div className="space-y-2">
              <Label htmlFor="casa">Nome da casa</Label>
              <Input
                id="casa"
                value={houseName}
                onChange={(e) => setHouseName(e.target.value)}
                placeholder="Ex.: Apartamento 302"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="moradores">Número de moradores</Label>
              <Input
                id="moradores"
                type="number"
                min={1}
                max={8}
                value={people}
                onChange={(e) => setPeople(e.target.value)}
                className="rounded-xl"
              />
            </div>
            <Button type="submit" className="press w-full rounded-xl">
              Criar casa
            </Button>
          </form>
        ) : null}

        {step === 'join' ? (
          <form
            className="card-soft animate-rise space-y-4 p-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (code.trim().length < 4) {
                toast.error('Informe o código ou o link de convite.');
                return;
              }
              finish({ mode: 'roommates', houseName: 'Apartamento da Ana' });
              toast.success('Você entrou na casa.');
            }}
          >
            <h1 className="text-xl font-bold">Entrar em uma casa</h1>
            <div className="space-y-2">
              <Label htmlFor="codigo">Código ou link de convite</Label>
              <Input
                id="codigo"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Ex.: Morada-4821"
                className="rounded-xl"
              />
            </div>
            <p className="text-muted-foreground flex items-center gap-2 text-xs">
              <KeyRound className="size-3.5 shrink-0" />
              Pedi o código para quem criou a casa. A entrada por QR Code chega
              em breve.
            </p>
            <Button type="submit" className="press w-full rounded-xl">
              Entrar na casa
            </Button>
          </form>
        ) : null}
      </div>
    </div>
  );
}
