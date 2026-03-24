import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TasksPage';
import ComplaintsPage from './pages/ComplaintsPage';
import LoginPage from './pages/LoginPage';
import OperationsPage from './pages/OperationsPage';
import { useAuth } from './context/AuthContext';

const PrivateApp = () => {
  const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/tasks', label: 'Tasks' },
    { to: '/complaints', label: 'Complaints' },
    { to: '/operations', label: 'Operations' },
  ];

  return (
    <AppLayout>
      <nav className="mb-4 flex gap-2 text-sm">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-md px-3 py-2 ${isActive ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200'}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <Routes>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/complaints" element={<ComplaintsPage />} />
        <Route path="/operations" element={<OperationsPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AppLayout>
  );
};

const App = () => {
  const { user } = useAuth();
  return user ? <PrivateApp /> : <LoginPage />;
};

export default App;
