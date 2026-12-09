import { Routes, Route } from 'react-router-dom';
import LandingPage from './features/landing/landing-page';
import Login from './features/auth/login';
import SignUp from './features/auth/signup';
import { EmptyState } from './components/empty-state';
import { ListChecks } from 'lucide-react';
import UserMenu from './features/auth/user-menu';
import CalendarPage from './features/calendar/calendar';
import Dashboard from './features/dashboard/dashboard-page';
import BillsPage from './features/expenses/bills-page';
import ProfilePage from './features/profile/profile-page';
import SettingsPage from './features/settings/settings-page';
import { ShoppingListPanel } from './features/shopping/list-panel';
import TasksPage from './features/tasks/tasks-page';
import NotFound from "./components/not-found";
import Onboarding from "./features/onboarding/onboarding-page";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/landing" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/user-menu" element={<UserMenu />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/bills" element={<BillsPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/shopping-list" element={<ShoppingListPanel />} />
      <Route path="/tasks" element={<TasksPage />} />
      <Route
        path="/empty-state"
        element={
          <EmptyState
            icon={ListChecks}
            title="Nada para mostrar"
            description="Você ainda não tem itens para exibir."
          />
        }
      />
      <Route path="/not-found" element={<NotFound />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
