import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LogOut, User, Github } from 'lucide-react';
import { useAuth } from '@/auth/AuthContext';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="inline-flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-brand-navy text-white font-bold">U</span>
              <span className="font-semibold">User Profile Manager</span>
            </Link>
            <nav className="ml-6 hidden md:flex items-center gap-3 text-sm">
              {user && (
                <>
                  <NavItem to="/dashboard" label="Dashboard" />
                  <NavItem to="/profile" label="Profile" icon={<User className="h-4 w-4" />} />
                  <NavItem to="/repos" label="GitHub Repos" icon={<Github className="h-4 w-4" />} />
                </>
              )}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="hidden sm:block text-sm text-gray-600">Logged in as <strong>{user.email}</strong></span>
                <button
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-3 py-2 text-white text-sm hover:opacity-90 shadow-soft"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-sm underline">Login</Link>
                <Link to="/signup" className="text-sm underline">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        {children}
      </main>

      <footer className="border-t py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} UPM • Built with React + Tailwind
      </footer>
    </div>
  );
}

function NavItem({ to, label, icon }: { to: string; label: string; icon?: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "inline-flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-gray-100",
          isActive ? "bg-gray-100 font-medium" : "text-gray-700"
        ].join(" ")
      }
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}

