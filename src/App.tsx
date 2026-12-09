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
import AppShell from './features/auth/app';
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

const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app-layout',
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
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
  getParentRoute: () => appLayoutRoute,
  path: '/calendar',
  component: CalendarPage,
});

const billsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/bills',
  component: BillsPage,
});

const profileRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/profile',
  component: ProfilePage,
});

const settingsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/settings',
  component: SettingsPage,
});

const shoppingListRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/shopping-list',
  component: ShoppingListPanel,
});

const tasksRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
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
  path: '/login',
  component: Login,
});

const criarContaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signup',
  component: SignUp,
});

const inicioRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/dashboard',
  component: Dashboard,
});

const perfilRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/profile',
  component: ProfilePage,
});

const recuperarSenhaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/password-recovery',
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
  onboardingRoute,
  userMenuRoute,
  emptyStateRoute,
  entrarRoute,
  criarContaRoute,
  recuperarSenhaRoute,
  notFoundRoute,
  appLayoutRoute.addChildren([
    dashboardRoute,
    calendarRoute,
    billsRoute,
    profileRoute,
    settingsRoute,
    shoppingListRoute,
    tasksRoute,
    inicioRoute,
    perfilRoute,
  ]),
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
