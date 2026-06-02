import React from 'react';
import {
  Code, Smartphone, Layout, Terminal, ChevronRight,
  Database, Zap, Camera, Video, Award, Plane, Scissors
} from 'lucide-react';
import { useMode } from '../context/ModeContext';

export const About: React.FC = () => {
  const { isIT } = useMode();
  return isIT ? <AboutIT /> : <AboutCreative />;
};

// ════════════════════════════════════════════
// ABOUT — MODE IT
// ════════════════════════════════════════════
const AboutIT: React.FC = () => (
  <div className="flex flex-col w-full">

    {/* HERO */}
    <section className="relative overflow-hidden bg-white pt-24 pb-24 lg:pt-32 lg:pb-40">
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200/50 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/50 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="inline-block py-1 px-4 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm mb-6 border border-indigo-200">
          Mon Parcours IT
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight tracking-tight">
          De la passion
          <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            au code source.
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
          Actuellement en 2ème année de BUT Informatique en alternance, je me spécialise dans le développement web et la création d'interfaces utilisateur modernes, réactives et accessibles.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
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
        onClick={() => document.getElementById('vision-section')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronRight className="w-8 h-8 text-indigo-400 transform rotate-90" />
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

    <ProfileCard
      title="Le Développeur"
      name="Clément Gosse"
      role="Étudiant Développeur Frontend — BUT Informatique"
      bio="Curieux, rigoureux et autonome. J'aime transformer des problèmes techniques en solutions graphiques. À la recherche de nouveaux défis pour valider mes acquis et monter en compétences sur des projets réels."
      cta="Voir mes disponibilités"
      profileImg="/images/profil.png"
    />
  </div>
);

// ════════════════════════════════════════════
// ABOUT — MODE CRÉATIF
// ════════════════════════════════════════════
const AboutCreative: React.FC = () => (
  <div className="flex flex-col w-full">

    {/* HERO */}
    <section className="relative overflow-hidden bg-white pt-24 pb-24 lg:pt-32 lg:pb-40">
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200/50 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/50 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="inline-block py-1 px-4 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm mb-6 border border-purple-200">
          Mon Histoire
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight tracking-tight">
          Lorsque la passion
          <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
            devient une profession
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
          Après 2 ans de pilotage, j'ai décidé de passer ma formation de télépilote professionnel et d'ouvrir mon auto-entreprise afin de vivre de ma passion pour la création vidéo.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {[
            { stat: 'DGAC', label: 'Télépilote Certifié', sub: 'Vols déclarés et sécurisés', color: 'text-indigo-600' },
            { stat: '4K', label: 'Haute Résolution', sub: 'Prises de vues premium', color: 'text-purple-600' },
            { stat: '100%', label: 'Sur-mesure', sub: 'Un montage qui vous ressemble', color: 'text-blue-600' },
          ].map(({ stat, label, sub, color }, i) => (
            <div key={i} className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
              <div className={`text-4xl font-black ${color} mb-2 group-hover:scale-110 transition-transform`}>{stat}</div>
              <div className="text-gray-700 font-medium">{label}</div>
              <div className="text-sm text-gray-500 mt-1">{sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
        onClick={() => document.getElementById('constat-section')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronRight className="w-8 h-8 text-purple-400 transform rotate-90" />
      </div>
    </section>

    {/* LE CONSTAT */}
    <section id="constat-section" className="py-32 bg-gray-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-purple-400 font-bold text-sm uppercase tracking-wider mb-4 block">Le Constat</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Vos souvenirs devraient rester intacts
              <span className="text-purple-400"> à jamais.</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
              <p>
                <strong className="text-white">Jules et Mélanie, 35 et 33 ans.</strong>{' '}
                Mariés avec un budget limité à l'époque, ils regrettent de ne pas avoir de belles images de leur mariage. Ils seraient prêts à tout pour revivre ce moment.
              </p>
              <p>
                <strong className="text-white">Hugo, 26 ans.</strong>{' '}
                Organisateur d'un tournoi de foot, il aimerait immortaliser les matchs, mais les réglementations drone sont trop strictes pour lui.
              </p>
              <div className="p-6 bg-purple-900/30 border border-purple-500/30 rounded-2xl mt-8">
                <p className="text-xl font-semibold text-purple-200 italic">
                  "Et si la création de vos vidéos devenait simple, professionnelle et sans compromis sur la qualité ?"
                </p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 flex items-center justify-center overflow-hidden border border-gray-800">
              <img
                src="https://images.unsplash.com/photo-1579965342575-16428a7c8881?auto=format&fit=crop&q=80&w=800"
                alt="Tournage vidéo"
                className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* MÉTHODE CRÉATIVE */}
    <section className="py-32 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <span className="text-purple-600 font-bold text-sm uppercase tracking-wide mb-4 block">Ma méthode</span>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
            De l'idée à{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">l'écran</span>
          </h2>
        </div>

        <div className="space-y-24">
          <ExpertiseBlock
            imgSrc="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800"
            imgAlt="Drone"
            icon={<Plane className="w-8 h-8 text-indigo-600" />}
            bgColor="bg-indigo-100"
            title="Prise de vue aérienne"
            subtitle="Télépilote Certifié DGAC"
            body="Donnez de la hauteur à vos projets. Je gère l'aspect créatif mais aussi toute la partie légale (autorisations de vol) pour des images aériennes spectaculaires."
            bullets={[
              { icon: <Award className="w-5 h-5 text-indigo-500" />, text: 'Certification DGAC' },
              { icon: <Video className="w-5 h-5 text-indigo-500" />, text: 'Vidéo 4K fluide et stabilisée' },
            ]}
            reverse={false}
          />

          <ExpertiseBlock
            imgSrc="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&q=80&w=800"
            imgAlt="Camera"
            icon={<Camera className="w-8 h-8 text-purple-600" />}
            bgColor="bg-purple-100"
            title="Captation au sol"
            subtitle="Discrétion & Qualité"
            body="Équipé de matériel moderne (iPhone 15 Pro, stabilisateurs, fond vert, éclairage), je capture les moments sur le vif avec une qualité cinématographique."
            bullets={[
              { icon: <Camera className="w-5 h-5 text-purple-500" />, text: 'Matériel léger et polyvalent' },
              { icon: <Video className="w-5 h-5 text-purple-500" />, text: 'Maîtrise de la lumière et du cadre' },
            ]}
            reverse={true}
          />

          <ExpertiseBlock
            imgSrc="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800"
            imgAlt="Montage"
            icon={<Scissors className="w-8 h-8 text-blue-600" />}
            bgColor="bg-blue-100"
            title="Post-Production"
            subtitle="L'art de raconter une histoire"
            body="Formé professionnellement chez EDITING 360, j'utilise la suite Adobe depuis 2019. Rythme, colorimétrie et design sonore : c'est ici que la magie opère."
            bullets={[
              { icon: <Video className="w-5 h-5 text-blue-500" />, text: 'Suite Adobe (Premiere Pro, After Effects)' },
              { icon: <Scissors className="w-5 h-5 text-blue-500" />, text: 'Sound Design & Color Grading' },
            ]}
            reverse={false}
          />
        </div>
      </div>
    </section>

    <ProfileCard
      title="Qui suis-je ?"
      name="Clément Gosse"
      role="Créateur Visuel Freelance"
      bio="Passionné par l'image depuis toujours, j'accompagne particuliers et entreprises dans la création de leurs contenus vidéos. De la réflexion initiale à l'export final, je mets mon exigence technique et ma sensibilité artistique au service de votre projet."
      cta="Discutons de votre projet"
      profileImg="/images/profil.png"
    />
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

const ProfileCard = ({
  title, name, role, bio, cta, profileImg,
}: {
  title: string; name: string; role: string; bio: string; cta: string; profileImg: string;
}) => (
  <section className="py-32 bg-white border-t border-gray-100">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900">{title}</h2>
      </div>
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-xl border border-indigo-100 flex flex-col md:flex-row items-center gap-10">
        <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 rounded-full overflow-hidden border-8 border-white shadow-2xl">
          <img
            src={profileImg}
            alt={name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400';
            }}
          />
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-3xl font-bold text-gray-900">{name}</h3>
          <p className="text-indigo-600 font-semibold text-lg mt-1 mb-4">{role}</p>
          <p className="text-gray-600 leading-relaxed mb-6">{bio}</p>
          <a
            href="#/contact"
            className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg"
          >
            {cta}
            <ChevronRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </div>
    </div>
  </section>
);
