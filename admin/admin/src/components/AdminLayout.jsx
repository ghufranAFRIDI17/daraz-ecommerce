import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function navLinkClass({ isActive }) {
  return [
    'px-3 py-2 rounded-sm text-sm font-medium transition-colors',
    isActive ? 'bg-daraz-50 text-daraz-orange' : 'text-gray-700 hover:bg-gray-50 hover:text-daraz-orange',
  ].join(' ');
}

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Link to="/dashboard" className="font-bold text-lg text-gray-900">
                <span className="text-daraz-orange">daraz</span> admin
              </Link>
              <span className="text-xs text-gray-500 hidden sm:inline">
                {user?.email || ''}
              </span>
            </div>

            <nav className="flex flex-wrap items-center gap-2">
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
              <NavLink to="/products" className={navLinkClass}>
                Products
              </NavLink>
              <button type="button" onClick={handleLogout} className="btn-outline py-2 px-3 text-sm">
                Logout
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">{children}</main>
    </div>
  );
}
