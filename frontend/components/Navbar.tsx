import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', label: 'Accueil' },
  { path: '/portfolio', label: 'Réalisations' },
  { path: '/about', label: 'À propos' },
  { path: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-brand-ink/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <button
            type="button"
            className="flex flex-col items-start leading-tight text-white"
            onClick={() => navigate('/')}
          >
            <span className="text-lg font-extrabold tracking-tight">
              Clément <span className="text-brand-lime">Gosse</span>
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">Vidéaste · Drone</span>
          </button>

          <div className="hidden items-center space-x-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive ? 'text-brand-lime' : 'text-white/70 hover:text-white'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:block">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="rounded-full bg-brand-blue px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-lime hover:text-brand-ink"
            >
              Devis gratuit
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white/80 hover:text-white md:hidden"
            aria-label="Ouvrir le menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-brand-ink md:hidden">
          <div className="space-y-1 px-4 pb-6 pt-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive ? 'bg-white/5 text-brand-lime' : 'text-white/80 hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                navigate('/contact');
              }}
              className="mt-3 w-full rounded-full bg-brand-blue px-5 py-3 text-base font-bold text-white"
            >
              Devis gratuit
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
