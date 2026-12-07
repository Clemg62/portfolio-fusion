export type Categorie = 'Sport' | 'Événement' | 'Drone' | 'Lifestyle' | 'Motion design';

export interface Realisation {
  id: string;
  titre: string;
  client: string;
  categories: Categorie[];
  description: string;
  video: string;
  poster: string;
  format: 'vertical' | 'horizontal';
  youtubeId?: string;
  enAvant?: boolean;
}

export const REALISATIONS: Realisation[] = [
  {
    id: 'crosspadel',
    titre: 'Portes ouvertes',
    client: 'Cross Padel, La Croix-Valmer',
    categories: ['Événement', 'Sport'],
    description:
      "L'accueil, l'ambiance et les matchs de la journée portes ouvertes du club, réunis dans un récap dynamique pour Instagram.",
    video: '/videos/crosspadel.mp4',
    poster: '/images/crosspadel.jpg',
    format: 'vertical',
    enAvant: true,
  },
  {
    id: 'gavarnie',
    titre: 'Gavarnie',
    client: 'Projet personnel',
    categories: ['Lifestyle'],
    description:
      "Une journée dans les Pyrénées racontée en 40 secondes : le trajet, l'arrivée au pied du cirque, la rivière, le retour sous la pluie.",
    video: '/videos/gavarnie.mp4',
    poster: '/images/gavarnie.jpg',
    format: 'vertical',
    enAvant: true,
  },
  {
    id: 'aquaboxe',
    titre: 'Aqua Boxe',
    client: 'Chris, coach sportif',
    categories: ['Sport', 'Drone'],
    description:
      "Une séance d'aqua boxe filmée au sol, dans l'eau et au drone. Un réel vertical livré prêt à publier, avec les infos de réservation du coach.",
    video: '/videos/aquaboxe.mp4',
    poster: '/images/aquaboxe.jpg',
    format: 'vertical',
    enAvant: true,
  },
  {
    id: 'tournoi-sttropez',
    titre: 'Tournoi de Saint-Tropez',
    client: 'Cross Padel, La Croix-Valmer',
    categories: ['Événement', 'Sport'],
    description:
      "Le tournoi de Cross Padel à Saint-Tropez : l'accueil, les inscriptions, les matchs et la photo de groupe, en un réel vertical.",
    video: '/videos/tournoi-sttropez.mp4',
    poster: '/images/tournoi-sttropez.jpg',
    format: 'vertical',
  },
  {
    id: 'crosspadel-jeu',
    titre: 'Sur le terrain',
    client: 'Cross Padel, La Croix-Valmer',
    categories: ['Sport'],
    description:
      "Les échanges, les volées et les placements des joueurs, filmés au plus près du jeu pendant les portes ouvertes du club.",
    video: '/videos/crosspadel-jeu.mp4',
    poster: '/images/crosspadel-jeu.jpg',
    format: 'vertical',
  },
  {
    id: 'aquaboxe-gopro',
    titre: 'Aqua Boxe, immersion',
    client: 'Chris, coach sportif',
    categories: ['Sport'],
    description:
      "Caméra embarquée moitié dans l'eau, moitié dehors : un format immersif qui arrête le défilement sur les réseaux.",
    video: '/videos/aquaboxe-gopro.mp4',
    poster: '/images/aquaboxe-gopro.jpg',
    format: 'vertical',
  },
  {
    id: 'mariage',
    titre: 'Mariage de Christophe & Peggy',
    client: 'Particuliers',
    categories: ['Événement', 'Drone'],
    description:
      'Le film de la journée : préparatifs, cérémonie, soirée, avec des plans drone de la propriété.',
    video: '/videos/mariage_chris.mp4',
    poster: '/images/mariage.jpg',
    format: 'horizontal',
    youtubeId: 'X2pQgm1iuf4',
  },
  {
    id: 'motion-tennisballon',
    titre: 'Les règles du tennis-ballon',
    client: 'Motion design',
    categories: ['Motion design'],
    description:
      'Une explication animée dans After Effects : personnages, titres, terrain, score et transitions.',
    video: '/videos/motion-tennisballon.mp4',
    poster: '/images/motion-tennisballon.jpg',
    format: 'horizontal',
  },
];

export const CATEGORIES: Categorie[] = ['Sport', 'Événement', 'Drone', 'Lifestyle', 'Motion design'];
