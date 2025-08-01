import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path
      ? 'text-yellow-300 border-b-2 border-yellow-300'
      : 'text-white';

  return (
    <nav className="bg-green-700 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left Side: Title */}
        <h1 className="text-2xl font-extrabold tracking-wide text-yellow-300 select-none">
          Smart Journal
        </h1>

        {/* Right Side: Navigation Links */}
        <div className="flex space-x-8 text-lg font-semibold">
          <Link
            to="/"
            className={`transition-colors duration-300 hover:text-yellow-400 border-b-2 border-transparent hover:border-yellow-400 ${isActive('/')}`}
          >
            Home
          </Link>
          <Link
            to="/journal"
            className={`transition-colors duration-300 hover:text-yellow-400 border-b-2 border-transparent hover:border-yellow-400 ${isActive('/journal')}`}
          >
            Journal
          </Link>
          <Link
            to="/settings"
            className={`transition-colors duration-300 hover:text-yellow-400 border-b-2 border-transparent hover:border-yellow-400 ${isActive('/settings')}`}
          >
            Settings
          </Link>
          <Link
            to="/login"
            className={`transition-colors duration-300 hover:text-yellow-400 border-b-2 border-transparent hover:border-yellow-400 ${isActive('/login')}`}
          >
            Logout
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
