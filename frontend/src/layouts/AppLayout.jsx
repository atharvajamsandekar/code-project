import Navbar from '../components/Navbar';

const AppLayout = ({ children }) => (
  <div className="min-h-screen bg-slate-100">
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
  </div>
);

export default AppLayout;
