import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, Smartphone, Trophy, Plane, Scissors,
  MessageCircle, ClipboardList, Video, Send, Camera, Mic, Move,
} from 'lucide-react';
import { REALISATIONS, Realisation } from '../data/realisations';
import { VideoCard, VideoModal } from '../components/VideoCard';

const UNIVERS = ['Sport', 'Événements', 'Mariages', 'Lifestyle & tourisme', 'Drone', 'Motion design'];

const OFFRES = [
  {
    icon: <Smartphone className="h-7 w-7" />,
    titre: 'Réels pour les réseaux',
    texte:
      'Des vidéos verticales de 30 à 60 secondes pour Instagram, TikTok et Facebook : tournage, montage rythmé, sous-titres et musique sous licence.',
    pour: 'Commerces, coachs, clubs, hébergements, restaurants',
  },
  {
    icon: <Trophy className="h-7 w-7" />,
    titre: 'Événements & sport',
    texte:
      "Tournoi, portes ouvertes, séance, mariage : le récap de votre journée, plus des extraits courts à publier tout de suite.",
    pour: 'Associations, clubs sportifs, particuliers',
  },
  {
    icon: <Plane className="h-7 w-7" />,
    titre: 'Prises de vue drone',
    texte:
      'Des images aériennes de votre lieu, de votre événement ou de votre activité, dans le respect de la réglementation.',
    pour: 'Lieux, hébergements, événements, sport',
  },
  {
    icon: <Scissors className="h-7 w-7" />,
    titre: 'Montage & motion design',
    texte:
      "Vous avez déjà les images ? Je monte, j'étalonne et j'anime vos titres, logos et explications dans Premiere Pro et After Effects.",
    pour: 'Créateurs, entreprises, associations',
  },
];

const ETAPES = [
  { icon: <MessageCircle className="h-6 w-6" />, titre: 'On échange', texte: 'Vous me présentez votre projet, je vous envoie un devis gratuit.' },
  { icon: <ClipboardList className="h-6 w-6" />, titre: 'Je prépare', texte: 'Liste de plans, repérage, planning : rien n’est laissé au hasard.' },
  { icon: <Video className="h-6 w-6" />, titre: 'Je tourne', texte: 'Au sol, au stabilisateur et au drone, avec un son propre.' },
  { icon: <Send className="h-6 w-6" />, titre: 'Je livre', texte: 'Montage, étalonnage, formats prêts pour vos réseaux et votre site.' },
];

const MATERIEL = [
  { icon: <Camera className="h-5 w-5" />, texte: 'Sony ZV-E10 II · Sigma 18-50 mm f/2.8' },
  { icon: <Plane className="h-5 w-5" />, texte: 'DJI Mini 5 Pro · exploitant drone déclaré DGAC' },
  { icon: <Move className="h-5 w-5" />, texte: 'Stabilisateur DJI RS 4 Mini · DJI Osmo Pocket 3' },
  { icon: <Mic className="h-5 w-5" />, texte: 'Micros sans fil DJI Mic 2' },
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [ouvert, setOuvert] = useState<Realisation | null>(null);
  const enAvant = REALISATIONS.filter((r) => r.enAvant);

  return (
    <div className="flex flex-col bg-brand-ink text-white">

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-blue/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-brand-orange/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <span className="mb-6 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-white/80">
              Vidéaste & télépilote drone · Var · Côte d'Azur
            </span>
            <h1 className="mb-6 text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Des vidéos qui font <span className="text-brand-lime">vivre</span> votre activité.
            </h1>
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl">
              Réels pour les réseaux, événements, sport, mariages et prises de vue aériennes.
              Je filme, je monte et je vous livre des vidéos prêtes à publier.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="inline-flex items-center rounded-full bg-brand-blue px-7 py-4 text-base font-bold text-white transition-colors hover:bg-brand-lime hover:text-brand-ink"
              >
                Demander un devis gratuit
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button
                onClick={() => navigate('/portfolio')}
                className="inline-flex items-center rounded-full border border-white/25 px-7 py-4 text-base font-bold text-white transition-colors hover:border-white hover:bg-white/5"
              >
                Voir mes réalisations
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative aspect-[9/16] w-64 overflow-hidden rounded-[2.2rem] border-[6px] border-white/10 bg-black shadow-2xl shadow-brand-blue/30 sm:w-72">
              <video
                src="/videos/hero-loop.mp4"
                poster="/images/crosspadel-jeu.jpg"
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-brand-lime px-3 py-1 text-xs font-bold uppercase text-brand-ink">
                Cross Padel · Gavarnie
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-6 text-sm font-semibold uppercase tracking-[0.15em] text-white/60">
          {UNIVERS.map((u, i) => (
            <React.Fragment key={u}>
              {i > 0 && <span className="hidden text-brand-orange sm:inline">•</span>}
              <span>{u}</span>
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-orange">Réalisations</span>
              <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Quelques projets récents</h2>
            </div>
            <button
              onClick={() => navigate('/portfolio')}
              className="inline-flex items-center font-bold text-brand-lime hover:underline"
            >
              Toutes les réalisations <ArrowRight className="ml-1 h-5 w-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {enAvant.map((p) => (
              <VideoCard key={p.id} projet={p} onOpen={() => setOuvert(p)} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-paper py-24 text-brand-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-blue">Offres</span>
            <h2 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">Ce que je peux faire pour vous</h2>
            <p className="text-lg text-gray-600">Chaque projet est différent : toutes les prestations sont sur devis, gratuit et sans engagement.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {OFFRES.map((o) => (
              <div key={o.titre} className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                  {o.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold">{o.titre}</h3>
                <p className="mb-5 flex-grow leading-relaxed text-gray-600">{o.texte}</p>
                <p className="mb-5 text-sm font-semibold text-gray-500">Pour : {o.pour}</p>
                <button
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center text-sm font-bold text-brand-blue hover:text-brand-orange"
                >
                  Sur devis · me contacter <ArrowRight className="ml-1 h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-brand-orange">Comment ça se passe</span>
            <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">De l'idée à la vidéo publiée</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ETAPES.map((e, i) => (
              <div key={e.titre} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-lime text-brand-ink">{e.icon}</span>
                  <span className="text-sm font-bold text-white/40">0{i + 1}</span>
                </div>
                <h3 className="mb-2 text-xl font-bold">{e.titre}</h3>
                <p className="leading-relaxed text-white/65">{e.texte}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-white/10 p-8">
            <p className="mb-6 text-center text-sm font-bold uppercase tracking-widest text-white/50">Mon matériel</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {MATERIEL.map((m) => (
                <div key={m.texte} className="flex items-center gap-3 text-white/80">
                  <span className="text-brand-lime">{m.icon}</span>
                  {m.texte}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-blue py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="mb-5 text-3xl font-extrabold md:text-5xl">Un projet en tête ?</h2>
          <p className="mb-10 text-lg text-white/85">Devis gratuit, réponse sous 24 h.</p>
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center rounded-full bg-brand-lime px-8 py-4 text-lg font-bold text-brand-ink transition-colors hover:bg-white"
          >
            Parlons de votre vidéo
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      <VideoModal projet={ouvert} onClose={() => setOuvert(null)} />
    </div>
  );
};
