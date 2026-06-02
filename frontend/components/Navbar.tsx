import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Code, Film } from 'lucide-react';
import { useMode } from '../context/ModeContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { mode, setMode } = useMode();

  const navItems = [
    { path: '/', label: 'Accueil' },
    { path: '/about', label: mode === 'it' ? 'Parcours' : 'À propos' },
    { path: '/portfolio', label: mode === 'it' ? 'Projets' : 'Réalisations' },
    { path: '/contact', label: 'Contact' },
  ];

  const activeColor = mode === 'it' ? 'text-indigo-600' : 'text-purple-600';
  const activeBg = mode === 'it' ? 'bg-indigo-50' : 'bg-purple-50';

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* Logo */}
          <div
            className="flex-shrink-0 cursor-pointer font-bold text-lg text-gray-900 tracking-tight"
            onClick={() => navigate('/')}
          >
            Clément <span className={mode === 'it' ? 'text-indigo-600' : 'text-purple-600'}>Gosse</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 ${
                    isActive ? `${activeColor} font-semibold` : 'text-gray-600 hover:text-gray-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Mode Toggle Pill (desktop) */}
          <div className="hidden md:flex items-center">
            <div className="flex items-center bg-gray-100 rounded-full p-1 gap-1">
              <button
                onClick={() => setMode('it')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  mode === 'it'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Code className="w-4 h-4" />
                Dev
              </button>
              <button
                onClick={() => setMode('creative')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  mode === 'creative'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Film className="w-4 h-4" />
                Créatif
              </button>
            </div>
          </div>

          {/* Mobile: mini toggle + hamburger */}
          <div className="flex items-center gap-3 md:hidden">
            <div className="flex items-center bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setMode('it')}
                className={`p-1.5 rounded-full transition-all duration-200 ${
                  mode === 'it' ? 'bg-indigo-600 text-white' : 'text-gray-500'
                }`}
                aria-label="Mode Développeur"
              >
                <Code className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMode('creative')}
                className={`p-1.5 rounded-full transition-all duration-200 ${
                  mode === 'creative' ? 'bg-purple-600 text-white' : 'text-gray-500'
                }`}
                aria-label="Mode Créatif"
              >
                <Film className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900"
              aria-label="Ouvrir le menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? `${activeBg} ${activeColor}`
                      : 'text-gray-600 hover:bg-gray-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
