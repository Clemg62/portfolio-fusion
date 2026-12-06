import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Code, Smartphone, Layout, Terminal, ChevronRight,
  Database, Zap, Camera, Video, Award, Plane, Scissors,
  Building2, Wifi, Globe, Headphones, Download, Linkedin, Github,
  ArrowRight, Clock, Layers, MapPin
} from 'lucide-react';

// ════════════════════════════════════════════
// À PROPOS — VIDÉASTE
// ════════════════════════════════════════════

const ATOUTS = [
  { icon: <Smartphone className="h-6 w-6" />, titre: 'Pensé pour les réseaux', texte: 'Je tourne et je monte directement pour le format vertical, là où vos clients regardent.' },
  { icon: <Layers className="h-6 w-6" />, titre: 'Tout-en-un', texte: 'Tournage au sol, drone, son, montage, étalonnage et motion design : un seul interlocuteur.' },
  { icon: <Clock className="h-6 w-6" />, titre: 'Réactif', texte: 'Devis gratuit et réponse sous 24 h.' },
  { icon: <MapPin className="h-6 w-6" />, titre: 'Proche de vous', texte: 'Basé dans le Var, je me déplace sur la Côte d’Azur et partout en France.' },
];

const SAVOIR_FAIRE = [
  {
    img: '/images/aquaboxe.jpg',
    icon: <Plane className="h-6 w-6" />,
    titre: 'Prise de vue aérienne',
    sousTitre: 'Exploitant drone déclaré DGAC',
    texte:
      "Le drone donne de la hauteur et de l'ampleur à votre lieu ou à votre événement. Je prépare chaque vol en respectant la réglementation.",
  },
  {
    img: '/images/gavarnie.jpg',
    icon: <Camera className="h-6 w-6" />,
    titre: 'Tournage au sol',
    sousTitre: 'Hybride Sony, stabilisateur, micros sans fil',
    texte:
      "Portraits, action, ambiance : je filme les gens qui vivent votre activité, avec un rendu cinéma et un son propre.",
  },
  {
    img: '/images/motion-tennisballon.jpg',
    icon: <Scissors className="h-6 w-6" />,
    titre: 'Montage & motion design',
    sousTitre: 'Premiere Pro, After Effects, Photoshop',
    texte:
      "Rythme, couleurs, sous-titres, titres animés : c'est au montage que votre vidéo prend sa forme finale. Formé chez Editing 360, sur la suite Adobe depuis 2019.",
  },
];

export const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex w-full flex-col bg-brand-ink text-white">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand-blue/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[auto,1fr] lg:px-8 lg:py-28">
          <div className="mx-auto h-48 w-48 overflow-hidden rounded-full border-4 border-brand-lime shadow-2xl md:h-64 md:w-64">
            <img src="/images/profil.jpg" alt="Clément Gosse" className="h-full w-full object-cover" />
          </div>
          <div>
            <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-orange">À propos</span>
            <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Moi, c'est Clément. <span className="text-brand-lime">Vidéaste et télépilote drone.</span>
            </h1>
            <div className="space-y-4 text-lg leading-relaxed text-white/75">
              <p>
                Je filme depuis 2022 pour des clubs de sport, des coachs, des associations et des particuliers :
                séances, tournois, portes ouvertes, mariages.
              </p>
              <p>
                Mon objectif est simple : vous livrer des vidéos qui donnent envie de venir chez vous, de réserver
                votre activité ou de rejoindre votre club.
              </p>
            </div>
            <button
              onClick={() => navigate('/contact')}
              className="mt-8 inline-flex items-center rounded-full bg-brand-blue px-7 py-4 font-bold text-white transition-colors hover:bg-brand-lime hover:text-brand-ink"
            >
              Parlons de votre projet <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-brand-paper py-24 text-brand-ink">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-blue">Savoir-faire</span>
            <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Du tournage à la livraison</h2>
          </div>
          <div className="space-y-16">
            {SAVOIR_FAIRE.map((s, i) => (
              <div key={s.titre} className={`flex flex-col items-center gap-10 ${i % 2 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                <div className="w-full md:w-1/2">
                  <img src={s.img} alt={s.titre} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
                </div>
                <div className="md:w-1/2">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue text-white">{s.icon}</div>
                  <h3 className="mb-1 text-3xl font-bold">{s.titre}</h3>
                  <p className="mb-4 font-semibold text-brand-orange">{s.sousTitre}</p>
                  <p className="text-lg leading-relaxed text-gray-600">{s.texte}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-4xl font-extrabold tracking-tight md:text-5xl">Pourquoi travailler avec moi</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ATOUTS.map((a) => (
              <div key={a.titre} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-brand-lime text-brand-ink">{a.icon}</div>
                <h3 className="mb-2 text-xl font-bold">{a.titre}</h3>
                <p className="leading-relaxed text-white/65">{a.texte}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 flex justify-center">
            <a
              href="https://www.linkedin.com/in/clément-gosse-6a7118215"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white/80 transition-colors hover:border-white hover:text-white"
            >
              <Linkedin className="h-4 w-4" /> Mon LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

// ════════════════════════════════════════════
// ABOUT — MODE IT
// ════════════════════════════════════════════
export const AboutIT: React.FC = () => (
  <div className="flex flex-col w-full">

    {/* HERO */}
    <section className="relative overflow-hidden bg-white pt-24 pb-24 lg:pt-32 lg:pb-40">
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200/50 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/50 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-indigo-200 shadow-2xl">
            <img
              src="/images/profil.png"
              alt="Clément Gosse"
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400'; }}
            />
          </div>
        </div>
        <span className="inline-block py-1 px-4 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm mb-6 border border-indigo-200">
          Mon Parcours IT
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight tracking-tight">
          De la passion
          <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            au code source.
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
          Actuellement en 3e année de BUT Informatique en alternance au sein du Groupe PDM, je développe des compétences en infrastructure réseau, support technique et développement web.
        </p>

        {/* Liens rapides — visibles dès l'arrivée */}
        <div className="flex flex-wrap gap-3 justify-center mb-14">
          <a
            href="https://www.linkedin.com/in/clément-gosse-6a7118215"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a
            href="https://github.com/Clemg62"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-800 text-white text-sm font-semibold rounded-lg hover:bg-gray-900 transition-colors shadow-md"
          >
            <Github className="w-4 h-4" /> GitHub
          </a>
          <a
            href="/CV_Clement_Gosse.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-indigo-600 text-indigo-600 text-sm font-semibold rounded-lg hover:bg-indigo-50 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" /> Télécharger mon CV
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { stat: 'React', label: 'Framework Frontend', sub: 'Composants & Hooks' },
            { stat: 'PWA', label: 'Progressive Web Apps', sub: 'Expérience Mobile First' },
            { stat: 'UI/UX', label: 'Design & Intégration', sub: 'Tailwind CSS & Maquettes' },
          ].map(({ stat, label, sub }, i) => (
            <div
              key={i}
              className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className={`text-4xl font-black mb-2 group-hover:scale-110 transition-transform ${i === 0 ? 'text-indigo-600' : i === 1 ? 'text-purple-600' : 'text-blue-600'}`}>
                {stat}
              </div>
              <div className="text-gray-700 font-medium">{label}</div>
              <div className="text-sm text-gray-500 mt-1">{sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
        onClick={() => document.getElementById('alternance-section')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronRight className="w-8 h-8 text-indigo-400 transform rotate-90" />
      </div>
    </section>

    {/* ALTERNANCE — juste après le hero */}
    <section id="alternance-section" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-indigo-600 font-bold text-sm uppercase tracking-wide mb-4 block">Expérience Professionnelle</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Mon Alternance</h2>
          <p className="text-gray-500 text-lg">BUT Informatique — Semestre 4 · Janv.–Juin 2026</p>
        </div>

        {/* Carte entreprise */}
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-indigo-100 shadow-xl mb-8">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="flex-shrink-0 w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Groupe PDM</h3>
                  <p className="text-indigo-600 font-semibold mt-1">Les Prairies de la Mer · Grimaud (Var)</p>
                </div>
                <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 font-semibold text-sm px-4 py-2 rounded-full w-fit">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  En cours
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Participation Développement Management est un groupe spécialisé dans l'accompagnement d'établissements touristiques haut de gamme. Au sein du service informatique des Prairies de la Mer, je contribue au maintien en condition opérationnelle (MCO) d'une infrastructure réseau robuste à haute activité saisonnière.
              </p>
            </div>
          </div>
        </div>

        {/* Grille des missions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              icon: <Headphones className="w-5 h-5 text-indigo-600" />,
              bg: 'bg-indigo-50',
              title: 'Support N1/N2',
              desc: 'Assistance technique quotidienne (10–15 tickets/jour) auprès des utilisateurs : réception, bureaux, maintenance et sécurité.',
            },
            {
              icon: <Wifi className="w-5 h-5 text-purple-600" />,
              bg: 'bg-purple-50',
              title: 'Déploiement Réseau LAN',
              desc: "Architecture LAN complète pour un système de caisse (L'Addition) : câblage physique, configuration des équipements actifs, troubleshooting.",
            },
            {
              icon: <Zap className="w-5 h-5 text-blue-600" />,
              bg: 'bg-blue-50',
              title: 'Domotique Home Assistant',
              desc: "Conception et déploiement de scénarios d'automatisation YAML pour la gestion intelligente de l'éclairage et de la climatisation.",
            },
            {
              icon: <Globe className="w-5 h-5 text-indigo-600" />,
              bg: 'bg-indigo-50',
              title: 'PWA Portfolio',
              desc: 'Refactoring et enrichissement de cette application web progressive, déployée en production via Vercel.',
            },
          ].map(({ icon, bg, title, desc }, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                {icon}
              </div>
              <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* LA VISION */}
    <section id="vision-section" className="py-32 bg-gray-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-indigo-400 font-bold text-sm uppercase tracking-wider mb-4 block">La Vision</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Le web mérite des interfaces
              <span className="text-indigo-400"> performantes.</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
              <p>
                Aujourd'hui, une application web ne doit pas seulement "fonctionner". Elle doit être rapide, intuitive et s'adapter à tous les écrans.
              </p>
              <p>
                Durant ma formation et mes projets (comme l'application <strong className="text-white">Hélia</strong>), j'ai appris que l'expérience utilisateur est déterminée par la qualité du code en arrière-plan : architecture propre, gestion des états optimisée et bonnes pratiques de déploiement.
              </p>
              <div className="p-6 bg-indigo-900/30 border border-indigo-500/30 rounded-2xl mt-8">
                <p className="text-xl font-semibold text-indigo-200 italic">
                  "Mon objectif ? Transformer des logiques complexes en interfaces simples et fluides."
                </p>
              </div>
            </div>
          </div>

          {/* Code snippet décoratif */}
          <div className="relative group">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center overflow-hidden border border-gray-800 p-8">
              <div className="w-full h-full bg-gray-900 rounded-xl border border-gray-700 shadow-2xl p-6 font-mono text-sm text-indigo-300 overflow-hidden">
                <p><span className="text-pink-500">const</span> <span className="text-blue-400">Developer</span> = {'{'}</p>
                <p className="pl-4">name: <span className="text-green-400">'Clément Gosse'</span>,</p>
                <p className="pl-4">role: <span className="text-green-400">'Frontend Dev'</span>,</p>
                <p className="pl-4">skills: [<span className="text-green-400">'React'</span>, <span className="text-green-400">'Vite'</span>, <span className="text-green-400">'Tailwind'</span>],</p>
                <p className="pl-4">passion: <span className="text-green-400">'Clean Code'</span></p>
                <p>{'}'}</p>
                <br />
                <p><span className="text-blue-400">Developer</span>.<span className="text-yellow-200">build</span>();</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* MÉTHODE TECHNIQUE */}
    <section className="py-32 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <span className="text-indigo-600 font-bold text-sm uppercase tracking-wide mb-4 block">Processus de développement</span>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
            De la maquette au{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">déploiement</span>
          </h2>
        </div>

        <div className="space-y-24">
          <ExpertiseBlock
            imgSrc="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&q=80&w=800"
            imgAlt="UI Design"
            icon={<Layout className="w-8 h-8 text-indigo-600" />}
            bgColor="bg-indigo-100"
            title="Conception & UI/UX"
            subtitle="Penser avant de coder"
            body="Tout bon projet commence par une réflexion sur l'architecture et l'expérience utilisateur. J'attache une grande importance à la structure des données et au design visuel avant d'écrire la première ligne de code."
            bullets={[
              { icon: <Database className="w-5 h-5 text-indigo-500" />, text: 'Modélisation des données' },
              { icon: <Layout className="w-5 h-5 text-indigo-500" />, text: 'Intégration fidèle des maquettes' },
            ]}
            reverse={false}
          />

          <ExpertiseBlock
            imgSrc="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800"
            imgAlt="React Code"
            icon={<Code className="w-8 h-8 text-purple-600" />}
            bgColor="bg-purple-100"
            title="Développement Web"
            subtitle="L'écosystème React"
            body="Je code principalement des Single Page Applications (SPA) dynamiques en React. L'objectif est un code modulaire, réutilisable et facile à maintenir."
            bullets={[
              { icon: <Code className="w-5 h-5 text-purple-500" />, text: 'JavaScript & React.js' },
              { icon: <Zap className="w-5 h-5 text-purple-500" />, text: 'Environnement Vite & Tailwind CSS' },
            ]}
            reverse={true}
          />

          <ExpertiseBlock
            imgSrc="https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&q=80&w=800"
            imgAlt="Mobile App"
            icon={<Smartphone className="w-8 h-8 text-blue-600" />}
            bgColor="bg-blue-100"
            title="PWA & Déploiement"
            subtitle="Accessible partout"
            body="J'explore la création de Progressive Web Apps pour offrir une expérience proche du natif sur mobile. J'utilise Git pour le versioning et Vercel pour les mises en production."
            bullets={[
              { icon: <Smartphone className="w-5 h-5 text-blue-500" />, text: 'Configuration Service Workers' },
              { icon: <Terminal className="w-5 h-5 text-blue-500" />, text: 'Git, GitHub & CI/CD basique' },
            ]}
            reverse={false}
          />
        </div>
      </div>
    </section>

  </div>
);


// ════════════════════════════════════════════
// SOUS-COMPOSANTS PARTAGÉS
// ════════════════════════════════════════════

interface ExpertiseBullet { icon: React.ReactNode; text: string; }

const ExpertiseBlock = ({
  imgSrc, imgAlt, icon, bgColor, title, subtitle, body, bullets, reverse,
}: {
  imgSrc: string; imgAlt: string; icon: React.ReactNode; bgColor: string;
  title: string; subtitle: string; body: string;
  bullets: ExpertiseBullet[]; reverse: boolean;
}) => (
  <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}>
    <div className="lg:w-1/2 flex justify-center">
      <div className={`relative w-full max-w-md aspect-square bg-white ${reverse ? 'rounded-3xl rotate-3' : 'rounded-full'} shadow-2xl border-8 border-gray-50 flex items-center justify-center overflow-hidden group`}>
        <img src={imgSrc} alt={imgAlt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        {!reverse && <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-transparent transition-colors" />}
      </div>
    </div>
    <div className="lg:w-1/2">
      <div className={`w-16 h-16 ${bgColor} rounded-2xl flex items-center justify-center mb-6 shadow-sm`}>
        {icon}
      </div>
      <h3 className="text-3xl font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-gray-500 font-medium mb-4">{subtitle}</p>
      <p className="text-lg text-gray-600 leading-relaxed mb-6">{body}</p>
      <ul className="space-y-3">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-center text-gray-700 font-medium">
            {b.icon}
            <span className="ml-3">{b.text}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

