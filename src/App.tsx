import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router';
import { ListChecks } from 'lucide-react';
import { EmptyState } from './components/empty-state';
import NotFound from './components/not-found';
import Login from './features/auth/login';
import SignUp from './features/auth/signup';
import UserMenu from './features/auth/user-menu';
import CalendarPage from './features/calendar/calendar';
import Dashboard from './features/dashboard/dashboard-page';
import BillsPage from './features/expenses/bills-page';
import LandingPage from './features/landing/landing-page';
import Onboarding from './features/onboarding/onboarding-page';
import ProfilePage from './features/profile/profile-page';
import SettingsPage from './features/settings/settings-page';
import { ShoppingListPanel } from './features/shopping/list-panel';
import TasksPage from './features/tasks/tasks-page';

const rootRoute = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: NotFound,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage,
});

const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/landing',
  component: LandingPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signup',
  component: SignUp,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: Dashboard,
});

const onboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/onboarding',
  component: Onboarding,
});

const userMenuRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/user-menu',
  component: UserMenu,
});

const calendarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/calendar',
  component: CalendarPage,
});

const billsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/bills',
  component: BillsPage,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: ProfilePage,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: SettingsPage,
});

const shoppingListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/shopping-list',
  component: ShoppingListPanel,
});

const tasksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tasks',
  component: TasksPage,
});

const emptyStateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/empty-state',
  component: () => (
    <EmptyState
      icon={ListChecks}
      title="Nada para mostrar"
      description="Você ainda não tem itens para exibir."
    />
  ),
});

const entrarRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/entrar',
  component: Login,
});

const criarContaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/criar-conta',
  component: SignUp,
});

const inicioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/inicio',
  component: Dashboard,
});

const perfilRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/perfil',
  component: ProfilePage,
});

const recuperarSenhaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/recuperar-senha',
  component: Login,
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/not-found',
  component: NotFound,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  landingRoute,
  loginRoute,
  signupRoute,
  dashboardRoute,
  onboardingRoute,
  userMenuRoute,
  calendarRoute,
  billsRoute,
  profileRoute,
  settingsRoute,
  shoppingListRoute,
  tasksRoute,
  emptyStateRoute,
  entrarRoute,
  criarContaRoute,
  inicioRoute,
  perfilRoute,
  recuperarSenhaRoute,
  notFoundRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
