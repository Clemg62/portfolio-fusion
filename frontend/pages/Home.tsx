import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, Code, Film, Layout, Smartphone,
  Plane, Scissors, Video, Database, CheckCircle
} from 'lucide-react';
import { useMode } from '../context/ModeContext';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { mode, setMode } = useMode();

  return (
    <div className="flex flex-col min-h-screen">

      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white py-28 relative overflow-hidden">
        {/* Blobs de fond */}
        <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="flex justify-center mb-6">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl">
              <img src="/images/profil.png" alt="Clement Gosse" className="w-full h-full object-cover" />
            </div>
          </div>
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 border border-white/20 text-white/80 font-semibold text-sm mb-8">
            Disponible pour vos projets 2026
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Clément Gosse
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto leading-relaxed">
            Étudiant en{' '}
            <span className="text-indigo-400 font-semibold">BUT Informatique</span> en alternance
            <br />& <span className="text-purple-400 font-semibold">Créateur Visuel</span> — Drone · Vidéo · Montage
          </p>
          <p className="text-gray-400 text-base mb-14">
            Utilisez le switch <span className="font-semibold text-white">Dev / Créatif</span> en haut pour explorer chaque univers.
          </p>

          {/* Deux cartes univers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
            <button
              onClick={() => { setMode('it'); navigate('/portfolio'); }}
              className="group bg-white/10 hover:bg-indigo-600 border border-white/20 hover:border-indigo-400 rounded-2xl p-6 text-left transition-all duration-300 cursor-pointer"
            >
              <Code className="w-8 h-8 text-indigo-400 group-hover:text-white mb-4 transition-colors" />
              <h3 className="text-lg font-bold text-white mb-2">Profil Développeur</h3>
              <p className="text-gray-400 group-hover:text-indigo-100 text-sm transition-colors leading-relaxed">
                React, TypeScript, PWA — projets académiques, alternance & démo technique.
              </p>
              <div className="mt-4 flex items-center text-indigo-400 group-hover:text-white font-semibold text-sm">
                Voir mes projets
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => { setMode('creative'); navigate('/portfolio'); }}
              className="group bg-white/10 hover:bg-purple-600 border border-white/20 hover:border-purple-400 rounded-2xl p-6 text-left transition-all duration-300 cursor-pointer"
            >
              <Film className="w-8 h-8 text-purple-400 group-hover:text-white mb-4 transition-colors" />
              <h3 className="text-lg font-bold text-white mb-2">Profil Créateur</h3>
              <p className="text-gray-400 group-hover:text-purple-100 text-sm transition-colors leading-relaxed">
                Drone DGAC, montage Adobe, mariages & événements — créateur visuel freelance.
              </p>
              <div className="mt-4 flex items-center text-purple-400 group-hover:text-white font-semibold text-sm">
                Voir mes réalisations
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* ── COMPÉTENCES (mode-aware) ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">
              {mode === 'it' ? 'Compétences Techniques' : 'Mes Expertises Créatives'}
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              {mode === 'it'
                ? 'Un écosystème moderne pour développer des applications web performantes.'
                : 'Un savoir-faire complet, du tournage à la post-production.'}
            </p>
          </div>

          {mode === 'it' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <SkillCard
                icon={<Code className="w-8 h-8" />}
                title="React & TypeScript"
                desc="SPA modernes avec hooks, context API et composants réutilisables."
                color="indigo"
              />
              <SkillCard
                icon={<Layout className="w-8 h-8" />}
                title="UI/UX & Tailwind"
                desc="Interfaces responsives, intégration fidèle de maquettes, accessibilité."
                color="indigo"
              />
              <SkillCard
                icon={<Smartphone className="w-8 h-8" />}
                title="PWA & Mobile"
                desc="Progressive Web Apps avec service workers — expérience proche du natif."
                color="indigo"
              />
              <SkillCard
                icon={<Database className="w-8 h-8" />}
                title="Backend & BDD"
                desc="APIs REST, Express, Prisma, SQL — architecture fullstack."
                color="indigo"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <SkillCard
                icon={<Plane className="w-8 h-8" />}
                title="Télépilote Drone"
                desc="Certifié DGAC. Prises de vues aériennes 4K pour mariages et événements."
                color="purple"
              />
              <SkillCard
                icon={<Scissors className="w-8 h-8" />}
                title="Montage Vidéo"
                desc="Suite Adobe (Premiere Pro, After Effects). Formé chez EDITING 360."
                color="purple"
              />
              <SkillCard
                icon={<Video className="w-8 h-8" />}
                title="Cadreur"
                desc="Tournage au sol, iPhone 15 Pro, stabilisateurs, gestion lumière & fond vert."
                color="purple"
              />
              <SkillCard
                icon={<Film className="w-8 h-8" />}
                title="Formats Réseaux"
                desc="Reels, TikTok, Shorts — contenus dynamiques pour les réseaux sociaux."
                color="purple"
              />
            </div>
          )}
        </div>
      </section>

      {/* ── CTA FINAL (mode-aware) ── */}
      <section
        className={`py-20 text-white ${
          mode === 'it' ? 'bg-indigo-900' : 'bg-gray-900'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {mode === 'it'
              ? 'Un projet de développement ? Parlons-en.'
              : 'Un événement à immortaliser ? Contactez-moi.'}
          </h2>
          <p
            className={`text-lg mb-10 ${
              mode === 'it' ? 'text-indigo-200' : 'text-gray-400'
            }`}
          >
            {mode === 'it'
              ? 'Alternance, stage ou projet freelance — devis gratuit et réponse rapide.'
              : 'Mariage, corporate, drone — devis gratuit et réponse sous 24h.'}
          </p>
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center bg-white text-gray-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            <CheckCircle className="mr-2 w-5 h-5 text-indigo-600" />
            Me contacter
          </button>
        </div>
      </section>
    </div>
  );
};

// ── Composant carte réutilisable ──
const SkillCard = ({
  icon,
  title,
  desc,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: 'indigo' | 'purple';
}) => (
  <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1 border border-gray-100 group">
    <div
      className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${
        color === 'indigo'
          ? 'bg-indigo-50 group-hover:bg-indigo-600'
          : 'bg-purple-50 group-hover:bg-purple-600'
      }`}
    >
      <div
        className={`transition-colors duration-300 ${
          color === 'indigo'
            ? 'text-indigo-600 group-hover:text-white'
            : 'text-purple-600 group-hover:text-white'
        }`}
      >
        {icon}
      </div>
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{desc}</p>
  </div>
);
