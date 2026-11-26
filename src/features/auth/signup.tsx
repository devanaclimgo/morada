import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';

import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { AuthLayout } from './layout';
import { useMorada } from '../../lib/utils';

export default function SignUp() {
  const navigate = useNavigate();
  const { state, update } = useMorada();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });

  return (
    <AuthLayout
      title="Criar conta"
      description="Comece a organizar sua casa em poucos minutos."
      footer={
        <>
          Já tem conta?{' '}
          <Link
            to="/entrar"
            className="text-primary font-semibold hover:underline"
          >
            Entrar
          </Link>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!form.name.trim()) {
            toast.error('Informe seu nome.');
            return;
          }
          if (!form.email.includes('@')) {
            toast.error('Informe um e-mail válido.');
            return;
          }
          if (form.password.length < 8) {
            toast.error('A senha precisa ter pelo menos 8 caracteres.');
            return;
          }
          if (form.password !== form.confirm) {
            toast.error('As senhas não são iguais.');
            return;
          }
          update({
            profile: {
              ...state.profile,
              name: form.name.trim(),
              email: form.email.trim(),
            },
            onboarded: false,
          });
          navigate({ to: '/onboarding' });
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="nome">Nome</Label>
          <Input
            id="nome"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Como podemos te chamar?"
            className="rounded-xl"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="seu@email.com"
            className="rounded-xl"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="senha">Senha</Label>
          <Input
            id="senha"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Pelo menos 8 caracteres"
            className="rounded-xl"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmar">Confirmar senha</Label>
          <Input
            id="confirmar"
            type="password"
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
            placeholder="Repita a senha"
            className="rounded-xl"
          />
        </div>
        <Button type="submit" className="press w-full rounded-xl">
          Criar conta
        </Button>
      </form>
    </AuthLayout>
  );
}
