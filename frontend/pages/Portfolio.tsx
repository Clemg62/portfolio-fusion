import React, { useState } from 'react';
import {
  Briefcase, Code, Terminal, Database, Layout, FileText,
  CheckCircle2, GraduationCap, Github
} from 'lucide-react';
import { REALISATIONS, CATEGORIES, Categorie, Realisation } from '../data/realisations';
import { VideoCard, VideoModal } from '../components/VideoCard';

// ════════════════════════════════════════════
// DONNÉES — MODE IT
// ════════════════════════════════════════════

interface ITProject {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  icon: React.ReactNode;
  githubUrl?: string;
}

const IT_PROJECTS: ITProject[] = [
  {
    id: 1,
    title: 'Hélia — Assistant Virtuel',
    category: 'Web & PWA',
    description:
      "Développement d'un assistant virtuel intelligent sous forme de Progressive Web App. Gestion des états complexes, interface utilisateur optimisée et déploiement sur Vercel.",
    tech: ['React', 'Vite', 'Tailwind CSS', 'Service Workers', 'TypeScript'],
    icon: <Layout className="w-6 h-6 text-indigo-500" />,
    githubUrl: 'https://github.com/Clemg62',
  },
  {
    id: 2,
    title: 'Projet Quixo',
    category: 'Algorithmique & Logique',
    description:
      "Développement d'un jeu de plateau stratégique où le but est d'aligner plusieurs murs en poussant les cases du plateau. Implémentation complète de la logique de jeu.",
    tech: ['C', 'Python', 'Logique algorithmique'],
    icon: <Terminal className="w-6 h-6 text-emerald-500" />,
    githubUrl: 'https://github.com/Clemg62',
  },
  {
    id: 3,
    title: 'Rise & Fall',
    category: 'Jeu Multijoueur & BDD',
    description:
      "Jeu de tour par tour (15 min/tour) inspiré de Daifen. Jouable de 5 à 30 joueurs simultanément. Gestion des données des joueurs et de l'état du serveur en temps réel.",
    tech: ['Java', 'SQL', 'YAML', 'Architecture Client/Serveur'],
    icon: <Database className="w-6 h-6 text-orange-500" />,
    githubUrl: 'https://github.com/Clemg62',
  },
];

const EXPERIENCES = [
  {
    id: 1,
    period: '2024 — 2026',
    role: 'Alternance Informatique',
    company: 'Groupe PDM · Les Prairies de la Mer',
    description:
      "MCO de l'infrastructure réseau, support N1/N2 (10–15 tickets/jour), déploiement architecture LAN pour système de caisse, automatisations domotiques via Home Assistant.",
    isTech: true,
  },
  {
    id: 2,
    period: '2022 — 2026',
    role: 'Vidéaste / Content Creator',
    company: 'Académie de Football & Clubs sportifs',
    description:
      "Production, tournage (caméra, drone) et montage (Motion Design). Créativité, maîtrise des outils digitaux et autonomie.",
    isTech: false,
  },
  {
    id: 3,
    period: 'Juillet — Août 2023',
    role: 'Employé Polyvalent',
    company: 'Supérette Vival',
    description:
      "Gestion des stocks, encaissement, relation client. Adaptabilité et sens des responsabilités.",
    isTech: false,
  },
  {
    id: 4,
    period: 'Mai 2022',
    role: "Stage d'observation",
    company: 'BNP Paribas (Mougins)',
    description: "Découverte du monde de l'entreprise et du secteur bancaire.",
    isTech: false,
  },
];

const FORMATIONS = [
  {
    id: 1,
    period: '2024 — 2026',
    diploma: 'BUT Informatique',
    school: 'IUT de Nice · Site de Sophia-Antipolis',
    description:
      "Parcours logiciel et systèmes d'information. Alternance intégrée dès la 2ème année au sein du Groupe PDM.",
  },
  {
    id: 2,
    period: '2024',
    diploma: 'Baccalauréat Général',
    school: 'Spécialités Maths & NSI · Mention Bien',
    description:
      "Numérique et Sciences Informatiques (NSI) en spécialité, avec appétence pour les mathématiques et la logique.",
  },
];

const SOFT_SKILLS = [
  "Créativité", "Rigueur", "Autonomie",
  "Esprit d'analyse", "Adaptabilité", "Travail en équipe",
];

// ════════════════════════════════════════════
// PORTFOLIO — MODE IT
// ════════════════════════════════════════════

export const PortfolioIT: React.FC = () => (
  <div className="bg-gray-50 min-h-screen py-24 px-4 sm:px-6 lg:px-8">
    <div className="max-w-6xl mx-auto space-y-20">

      {/* En-tête */}
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
          Mes Projets & Expériences
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
          Un aperçu de mes réalisations académiques en développement et de mon parcours professionnel.
        </p>
      </div>

      {/* ── FORMATION (pleine largeur) ── */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 flex items-center border-b border-gray-200 pb-4 mb-8">
          <GraduationCap className="w-6 h-6 mr-3 text-amber-500" />
          Formation
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FORMATIONS.map((f) => (
            <div key={f.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex">
              <div className="w-1.5 bg-amber-400 flex-shrink-0" />
              <div className="p-7 flex flex-col gap-2 flex-1">
                <time className="text-xs font-bold uppercase tracking-widest text-gray-400">{f.period}</time>
                <h3 className="text-xl font-bold text-gray-900">{f.diploma}</h3>
                <p className="text-amber-600 font-semibold text-sm">{f.school}</p>
                <p className="text-gray-500 text-sm leading-relaxed mt-1">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PARCOURS PRO (pleine largeur) ── */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 flex items-center border-b border-gray-200 pb-4 mb-8">
          <Briefcase className="w-6 h-6 mr-3 text-indigo-600" />
          Parcours Pro
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex">
              <div className={`w-1.5 flex-shrink-0 ${exp.isTech ? 'bg-indigo-500' : 'bg-gray-300'}`} />
              <div className="p-7 flex flex-col gap-2 flex-1">
                <div className="flex items-center justify-between">
                  <time className="text-xs font-bold uppercase tracking-widest text-gray-400">{exp.period}</time>
                  {exp.isTech && (
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">Tech</span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{exp.role}</h3>
                <p className={`font-semibold text-sm ${exp.isTech ? 'text-indigo-600' : 'text-gray-500'}`}>{exp.company}</p>
                <p className="text-gray-500 text-sm leading-relaxed mt-1">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PROJETS SAÉ (pleine largeur) ── */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 flex items-center border-b border-gray-200 pb-4 mb-8">
          <Code className="w-6 h-6 mr-3 text-indigo-600" />
          Projets Académiques (SAÉ)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {IT_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gray-50 rounded-xl">{project.icon}</div>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  {project.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed flex-grow">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-lg"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 transition-colors mt-auto"
                >
                  <Github className="w-3.5 h-3.5" />
                  Voir le code
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── SOFT SKILLS ── */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 flex items-center border-b border-gray-200 pb-4 mb-8">
          <FileText className="w-6 h-6 mr-3 text-indigo-600" />
          Soft Skills
        </h2>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-wrap gap-4">
          {SOFT_SKILLS.map((skill, index) => (
            <div
              key={index}
              className="flex items-center bg-gray-50 px-4 py-2 rounded-lg border border-gray-100"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2" />
              <span className="text-gray-700 font-medium">{skill}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  </div>
);

// ════════════════════════════════════════════
// RÉALISATIONS VIDÉO
// ════════════════════════════════════════════

export const Portfolio: React.FC = () => {
  const [filtre, setFiltre] = useState<Categorie | 'Tout'>('Tout');
  const [ouvert, setOuvert] = useState<Realisation | null>(null);

  const visibles = filtre === 'Tout' ? REALISATIONS : REALISATIONS.filter((r) => r.categories.includes(filtre));
  const verticales = visibles.filter((r) => r.format === 'vertical');
  const horizontales = visibles.filter((r) => r.format === 'horizontal');

  return (
    <div className="min-h-screen bg-brand-ink px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-7xl text-center">
        <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-orange">Réalisations</span>
        <h1 className="mb-5 text-4xl font-extrabold tracking-tight md:text-6xl">Mes vidéos</h1>
        <p className="mx-auto max-w-2xl text-lg text-white/65">
          Survolez une vidéo pour un aperçu, cliquez pour la regarder en entier avec le son.
        </p>
      </div>

      <div className="mx-auto mb-12 flex max-w-7xl flex-wrap justify-center gap-2">
        {(['Tout', ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            onClick={() => setFiltre(c)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
              filtre === c ? 'bg-brand-lime text-brand-ink' : 'border border-white/15 text-white/70 hover:border-white/40 hover:text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {verticales.length > 0 && (
        <div className="mx-auto mb-10 grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {verticales.map((p) => (
            <VideoCard key={p.id} projet={p} onOpen={() => setOuvert(p)} />
          ))}
        </div>
      )}

      {horizontales.length > 0 && (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2">
          {horizontales.map((p) => (
            <VideoCard key={p.id} projet={p} onOpen={() => setOuvert(p)} />
          ))}
        </div>
      )}

      <VideoModal projet={ouvert} onClose={() => setOuvert(null)} />
    </div>
  );
};
