import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Code, Film } from 'lucide-react';
import { useMode } from '../context/ModeContext';

export const Footer: React.FC = () => {
  const { mode } = useMode();
  const accentColor = mode === 'it' ? 'text-indigo-600' : 'text-purple-600';
  const hoverColor = mode === 'it' ? 'hover:text-indigo-600' : 'hover:text-purple-600';

  return (
    <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div className="space-y-4">
            <h3 className={`font-bold text-2xl text-gray-900`}>
              Clément <span className={accentColor}>Gosse</span>
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Étudiant en BUT Informatique en alternance & Créateur Visuel freelance.<br />
              Drone · Vidéo · Développement Web.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="flex items-center gap-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">
                <Code className="w-3 h-3" /> Développeur
              </span>
              <span className="flex items-center gap-1.5 text-xs font-medium text-purple-600 bg-purple-50 px-3 py-1.5 rounded-full">
                <Film className="w-3 h-3" /> Créateur Visuel
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/" className={`${hoverColor} transition-colors`}>Accueil</Link></li>
              <li><Link to="/about" className={`${hoverColor} transition-colors`}>Parcours / À propos</Link></li>
              <li><Link to="/portfolio" className={`${hoverColor} transition-colors`}>Projets / Réalisations</Link></li>
              <li><Link to="/contact" className={`${hoverColor} transition-colors`}>Contact</Link></li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Légal</h4>
            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              <li><Link to="/legal" className={`${hoverColor} transition-colors`}>Mentions Légales</Link></li>
              <li><Link to="/privacy" className={`${hoverColor} transition-colors`}>Politique de Confidentialité</Link></li>
              <li><Link to="/cookies" className={`${hoverColor} transition-colors`}>Cookies</Link></li>
            </ul>
            <h4 className="font-bold text-gray-900 mb-2">Contact</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>clementgosse83@gmail.com</li>
              <li>France</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Clément Gosse. Tous droits réservés.
          </p>
          <div className="flex items-center text-sm text-gray-400 mt-4 md:mt-0">
            Fait avec <Heart size={14} className="text-rose-400 mx-1 fill-current" /> en React & Tailwind
          </div>
        </div>
      </div>
    </footer>
  );
};
