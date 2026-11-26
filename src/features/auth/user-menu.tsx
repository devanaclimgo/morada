import { useNavigate } from '@tanstack/react-router';
import { Link, UserIcon, Settings, LogOut } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from '../../components/ui/dropdown-menu';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '../../components/ui/avatar';

import { useMorada, initials } from '../../lib/utils';

export default function UserMenu() {
  const { state } = useMorada();
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <button
          className="press ring-offset-background focus-visible:ring-ring rounded-full focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          aria-label="Abrir menu da conta"
        >
          <Avatar className="size-9">
            {state.profile.avatar ? (
              <AvatarImage
                src={state.profile.avatar}
                alt={state.profile.name}
              />
            ) : null}
            <AvatarFallback className="bg-primary-soft text-primary-soft-foreground text-xs font-semibold">
              {initials(state.profile.name)}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-2xl">
        <DropdownMenuLabel className="font-normal">
          <p className="text-sm font-semibold">{state.profile.name}</p>
          <p className="text-muted-foreground truncate text-xs">
            {state.profile.email}
          </p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Link to="/perfil">
            <UserIcon className="size-4" /> Perfil
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Link to="/configuracoes">
            <Settings className="size-4" /> Configurações
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => navigate({ to: '/entrar' })}>
          <LogOut className="size-4" /> Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
