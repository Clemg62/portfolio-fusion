import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => (
  <footer className="border-t border-white/10 bg-brand-ink pb-8 pt-16 text-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        <div className="space-y-4">
          <h3 className="text-2xl font-extrabold">
            Clément <span className="text-brand-lime">Gosse</span>
          </h3>
          <p className="text-sm leading-relaxed text-white/60">
            Vidéaste et télépilote drone dans le Var.<br />
            Réels, événements, sport, mariages, drone et motion design.
          </p>
          <a
            href="https://www.linkedin.com/in/clément-gosse-6a7118215"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-blue"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        <div>
          <h4 className="mb-4 font-bold">Navigation</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link to="/" className="transition-colors hover:text-brand-lime">Accueil</Link></li>
            <li><Link to="/portfolio" className="transition-colors hover:text-brand-lime">Réalisations</Link></li>
            <li><Link to="/about" className="transition-colors hover:text-brand-lime">À propos</Link></li>
            <li><Link to="/contact" className="transition-colors hover:text-brand-lime">Contact & devis</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold">Contact</h4>
          <ul className="mb-6 space-y-2 text-sm text-white/60">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> clementgosse83@gmail.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> 06 46 52 53 43</li>
          </ul>
          <ul className="space-y-1 text-xs text-white/40">
            <li><Link to="/legal" className="hover:text-white">Mentions légales</Link></li>
            <li><Link to="/privacy" className="hover:text-white">Politique de confidentialité</Link></li>
            <li><Link to="/cookies" className="hover:text-white">Cookies</Link></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row">
        <p>© {new Date().getFullYear()} Clément Gosse. Tous droits réservés.</p>
        <Link to="/dev" className="hover:text-white">Profil développeur</Link>
      </div>
    </div>
  </footer>
);
