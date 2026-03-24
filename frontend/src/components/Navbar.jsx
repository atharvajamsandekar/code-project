import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <h1 className="font-semibold text-slate-900">UrbanTrack</h1>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-600">{user?.name}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{user?.role}</span>
          <button onClick={logout} className="rounded-md bg-slate-900 px-3 py-1.5 text-white">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
