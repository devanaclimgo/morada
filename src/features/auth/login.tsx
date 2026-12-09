import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';

import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { AuthLayout } from './layout';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <AuthLayout
      title="Entrar"
      description="Bem-vindo de volta ao Morada."
      footer={
        <>
          Não tem conta?{' '}
          <Link
            to="/criar-conta"
            className="text-primary font-semibold hover:underline"
          >
            Criar uma conta
          </Link>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!email.includes('@') || password.length < 4) {
            toast.error('Confira seu e-mail e sua senha.');
            return;
          }
          setLoading(true);
          setTimeout(() => navigate({ to: '/inicio' }), 500);
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="rounded-xl"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="senha">Senha</Label>
          <Input
            id="senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="rounded-xl"
          />
        </div>
        <Button
          type="submit"
          className="press w-full rounded-xl"
          disabled={loading}
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </Button>
        <Link
          to="/recuperar-senha"
          className="text-muted-foreground hover:text-foreground block text-center text-sm"
        >
          Esqueci minha senha
        </Link>
      </form>
    </AuthLayout>
  );
}
