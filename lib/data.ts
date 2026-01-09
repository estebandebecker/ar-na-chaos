export type EventStatus = 'upcoming' | 'ongoing' | 'finished';
export type EventType = 'tournament' | 'special-battle' | 'community' | 'seasonal';

export interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
  status: EventStatus;
  type: EventType;
  participants?: number;
  maxParticipants?: number;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  tags: string[];
  views?: number;
}

export interface Player {
  id: string;
  name: string;
  rank: number;
  wins: number;
  matches: number;
  level: number;
  avatar?: string;
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail: string;
  title: string;
  author: string;
  category: string;
  description?: string;
}

export const events: Event[] = [
  {
    id: '1',
    title: 'Tournoi des Champions Hiver 2025',
    description: 'Le plus grand tournoi de la saison ! Affrontez les meilleurs joueurs d\'Arena Chaos pour remporter des récompenses exclusives et le titre de Champion.',
    image: '/images/tournament-winter.jpg',
    date: '2025-02-15',
    time: '18:00',
    location: 'Serveur Principal - Arena VIP',
    status: 'upcoming',
    type: 'tournament',
    participants: 247,
    maxParticipants: 512,
  },
  {
    id: '2',
    title: 'Bataille Royale du Week-end',
    description: 'Combat intense en mode Battle Royale ! Soyez le dernier debout et gagnez des points d\'expérience doublés.',
    image: '/images/battle-royale.jpg',
    date: '2025-01-20',
    time: '20:00',
    location: 'Tous les serveurs',
    status: 'ongoing',
    type: 'special-battle',
    participants: 1523,
  },
  {
    id: '3',
    title: 'Soirée Communautaire - Build Battle',
    description: 'Rejoignez-nous pour une soirée créative ! Construisez la meilleure arène et votez pour vos préférées.',
    image: '/images/build-battle.jpg',
    date: '2025-01-25',
    time: '19:00',
    location: 'Serveur Créatif',
    status: 'upcoming',
    type: 'community',
    participants: 89,
    maxParticipants: 200,
  },
  {
    id: '4',
    title: 'Événement Saisonnier - Chaos Lunaire',
    description: 'Événement spécial du Nouvel An Lunaire avec des skins exclusifs, nouvelles armes et défis uniques !',
    image: '/images/lunar-chaos.jpg',
    date: '2025-01-29',
    time: '00:00',
    location: 'Tous les serveurs',
    status: 'upcoming',
    type: 'seasonal',
  },
  {
    id: '5',
    title: 'Duel des Légendes',
    description: 'Les 16 meilleurs joueurs s\'affrontent en combat singulier pour déterminer le champion ultime.',
    image: '/images/legends-duel.jpg',
    date: '2025-02-01',
    time: '21:00',
    location: 'Arena Olympus',
    status: 'upcoming',
    type: 'tournament',
    participants: 16,
    maxParticipants: 16,
  },
  {
    id: '6',
    title: 'Marathon de Noël 2024',
    description: 'Événement de 48h non-stop avec des récompenses toutes les heures ! Merci à tous pour votre participation.',
    image: '/images/christmas-marathon.jpg',
    date: '2024-12-24',
    time: '00:00',
    location: 'Tous les serveurs',
    status: 'finished',
    type: 'seasonal',
    participants: 3421,
  },
];

export const newsArticles: NewsArticle[] = [
  {
    id: '1',
    slug: 'nouvelle-mise-a-jour-2-5',
    title: 'Mise à jour 2.5 : Nouvelles armes et mode de jeu !',
    excerpt: 'Découvrez les nouveautés massives de la version 2.5 incluant 5 nouvelles armes, un mode capture de drapeau et des améliorations majeures.',
    content: `# Mise à jour 2.5 : L'Arsenal s'agrandit !

Chers joueurs d'Arena Chaos,

Nous sommes ravis de vous présenter la **mise à jour 2.5**, l'une des plus importantes de l'année ! Cette version apporte un contenu massif qui va révolutionner votre expérience de jeu.

## 🔫 Nouvelles Armes

Cinq nouvelles armes font leur apparition dans l'arsenal :

- **Plasma Rifle** : Arme à énergie à cadence de tir élevée
- **Sniper Quantique** : Fusil de précision avec vision thermique
- **Lance-roquettes Chaos** : Explosifs dévastateurs à aire d'effet
- **Épée Laser** : Arme de mêlée ultra-rapide
- **Bouclier Énergétique** : Déployez une protection temporaire

## 🎮 Nouveau Mode : Capture du Drapeau

Le mode tant attendu **Capture du Drapeau** est enfin disponible ! Formez des équipes stratégiques et coordonnez vos attaques pour capturer le drapeau ennemi tout en défendant le vôtre.

## ⚡ Améliorations et Corrections

- Optimisation des performances (+30% FPS)
- Nouveau système de matchmaking amélioré
- Interface utilisateur redessinée
- Correction de bugs majeurs
- Amélioration des hitboxes

## 🎨 Nouveaux Skins

Plus de 20 nouveaux skins légendaires sont disponibles dans la boutique et déblocables via les défis de la saison.

Rejoignez-nous dès maintenant pour découvrir tout ce nouveau contenu !

**- L'équipe Arena Chaos**`,
    image: '/images/update-2-5.jpg',
    author: 'DevTeam Arena Chaos',
    date: '2025-01-18',
    tags: ['Mise à jour', 'Armes', 'Mode de jeu'],
    views: 12453,
  },
  {
    id: '2',
    slug: 'resultats-tournoi-hiver-2024',
    title: 'Résultats du Tournoi d\'Hiver 2024',
    excerpt: 'Félicitations à ShadowNinja qui remporte le Tournoi d\'Hiver 2024 après des matchs épiques ! Découvrez le classement complet.',
    content: `# Le Tournoi d'Hiver 2024 : Un Succès Retentissant !

Le Tournoi d'Hiver 2024 s'est achevé dimanche dernier avec des matchs absolument spectaculaires !

## 🏆 Podium Final

**1ère place** : ShadowNinja - 50,000 Robux + Skin exclusif "Champion de Glace"
**2ème place** : ThunderStrike - 25,000 Robux + Skin "Tempête d'Argent"
**3ème place** : PhoenixRising - 10,000 Robux + Skin "Flamme de Bronze"

## 📊 Statistiques du Tournoi

- 512 participants
- 3 jours de compétition intense
- Plus de 15,000 spectateurs en direct
- 847 matchs joués

## 🎬 Moments Mémorables

La finale entre ShadowNinja et ThunderStrike restera dans les annales avec un score serré de 3-2. Le dernier round a duré 45 minutes, du jamais vu dans l'histoire du tournoi !

## 🎁 Récompenses

Tous les participants reçoivent un badge exclusif "Participant Tournoi Hiver 2024" et 1000 points d'expérience bonus.

Rendez-vous au prochain tournoi en février !`,
    image: '/images/winter-tournament-results.jpg',
    author: 'ChaosAdmin',
    date: '2025-01-12',
    tags: ['Tournoi', 'Résultats', 'Communauté'],
    views: 8921,
  },
  {
    id: '3',
    slug: 'guide-debutant-2025',
    title: 'Guide du Débutant 2025 : Maîtrisez Arena Chaos',
    excerpt: 'Nouveau sur Arena Chaos ? Ce guide complet vous apprendra tout ce qu\'il faut savoir pour devenir un champion.',
    content: `# Guide Complet du Débutant

Bienvenue dans **Arena Chaos** ! Ce guide vous aidera à faire vos premiers pas dans le jeu.

## 🎯 Les Bases

### Contrôles
- WASD : Déplacement
- Espace : Sauter
- Clic gauche : Tirer/Attaquer
- Clic droit : Viser
- R : Recharger
- Shift : Sprint

### Modes de Jeu

**Deathmatch** : Combat libre, chacun pour soi
**Team Battle** : Combat par équipes
**Capture du Drapeau** : Mode stratégique par équipes
**Battle Royale** : Soyez le dernier survivant

## 💡 Conseils pour Progresser

1. **Entraînez-vous** dans le mode Practice avant les matchs classés
2. **Testez différentes armes** pour trouver votre style
3. **Utilisez le terrain** à votre avantage
4. **Communiquez** avec votre équipe
5. **Complétez les défis** quotidiens pour gagner de l'XP

## 🎖️ Système de Rang

- Bronze : Niveau 1-10
- Argent : Niveau 11-25
- Or : Niveau 26-40
- Platine : Niveau 41-60
- Diamant : Niveau 61-80
- Légende : Niveau 81+

## 🛡️ Choix de votre Classe

**Assaut** : Équilibré, bon pour débuter
**Sniper** : Longue portée, requiert précision
**Tank** : Haute défense, déplacement lent
**Scout** : Rapide et agile

Bon jeu et amusez-vous bien !`,
    image: '/images/beginner-guide.jpg',
    author: 'ProGamer_FR',
    date: '2025-01-15',
    tags: ['Guide', 'Tutoriel', 'Débutant'],
    views: 15234,
  },
  {
    id: '4',
    slug: 'nouveaux-skins-collection-neon',
    title: 'Collection Néon : Les Nouveaux Skins Éblouissants',
    excerpt: 'La nouvelle collection de skins Néon illumine Arena Chaos avec des designs futuristes et lumineux.',
    content: `# Collection Néon : L'Avenir est Lumineux !

Préparez-vous à briller sur le champ de bataille avec notre toute nouvelle **Collection Néon** !

## ✨ Les Skins Disponibles

### Cyber Néon (Légendaire)
Design cyberpunk avec effets lumineux animés. Disponible pour 2,500 Robux.

### Plasma Warrior (Épique)
Armure futuriste aux teintes bleues et violettes. 1,800 Robux.

### Neon Ghost (Épique)
Apparence spectrale avec traînées lumineuses. 1,500 Robux.

### Electric Storm (Rare)
Effets d'électricité statique constant. 1,000 Robux.

## 🎁 Offre de Lancement

Achetez 3 skins de la collection et recevez le skin "Neon Master" GRATUITEMENT !

## 📅 Disponibilité

La collection sera disponible jusqu'au 15 février 2025.

Ne manquez pas cette occasion de vous démarquer dans l'arène !`,
    image: '/images/neon-collection.jpg',
    author: 'ArtTeam',
    date: '2025-01-10',
    tags: ['Skins', 'Boutique', 'Cosmétiques'],
    views: 10567,
  },
  {
    id: '5',
    slug: 'saison-3-annonce',
    title: 'Saison 3 Annoncée : Chaos Spatial',
    excerpt: 'La Saison 3 "Chaos Spatial" débarque le 1er février avec des maps dans l\'espace, nouvelles armes extraterrestres et battle pass épique !',
    content: `# Saison 3 : Chaos Spatial - Départ le 1er Février !

Préparez-vous à quitter la Terre ! La **Saison 3 : Chaos Spatial** vous emmène dans l'espace pour des combats intergalactiques.

## 🚀 Nouvelles Maps

- **Station Orbitale** : Combat en gravité réduite
- **Cratère Lunaire** : Paysage désolé avec bases souterraines
- **Vaisseau Abandonné** : Couloirs étroits et embuscades
- **Astéroïde Minier** : Plateforme instable en mouvement

## 👽 Armes Extraterrestres

- Laser Alien
- Canon à Plasma
- Grenade Antimatière
- Fusil à Rayons X

## 🎖️ Battle Pass Saison 3

100 niveaux de récompenses incluant :
- 5 skins légendaires spatial
- 10 armes exclusives
- Emotes et célébrations
- 5000 V-Coins

**Prix** : 950 Robux

## 🌟 Nouveautés

- Système de gravité dynamique
- Véhicules spatiaux
- Événements spéciaux hebdomadaires
- Nouveau système de craft

La Saison 2 se termine le 31 janvier - terminez vos défis !

## 📅 Date de Lancement

**1er Février 2025 à 00:00 UTC**

Préparez vos vaisseaux, champions !`,
    image: '/images/season-3-announce.jpg',
    author: 'DevTeam Arena Chaos',
    date: '2025-01-08',
    tags: ['Saison', 'Annonce', 'Battle Pass'],
    views: 18992,
  },
  {
    id: '6',
    slug: 'interview-shadow-ninja',
    title: 'Interview exclusive avec ShadowNinja',
    excerpt: 'Rencontre avec le champion du Tournoi d\'Hiver 2024. Découvrez ses secrets, stratégies et conseils pour réussir.',
    content: `# Interview : ShadowNinja, Champion du Tournoi d'Hiver

Nous avons eu la chance de discuter avec ShadowNinja, le grand vainqueur du Tournoi d'Hiver 2024.

## 🎤 L'Interview

**AC** : Félicitations pour ta victoire ! Comment te sens-tu ?

**SN** : Merci ! C'est incroyable, je ne m'attendais pas à aller si loin. La compétition était vraiment intense.

**AC** : Quelle est ta stratégie pour gagner ?

**SN** : Je me concentre beaucoup sur le positionnement et la lecture de l'adversaire. Il ne s'agit pas seulement d'avoir un bon aim, mais de comprendre le jeu.

**AC** : Quelle est ton arme préférée ?

**SN** : Définitivement le Plasma Rifle. Sa polyvalence est parfaite pour mon style de jeu rapide.

**AC** : Des conseils pour les joueurs qui veulent progresser ?

**SN** : Jouez régulièrement, regardez vos replays pour identifier vos erreurs, et surtout, amusez-vous ! Le skill vient avec le temps.

**AC** : Quel est ton prochain objectif ?

**SN** : Je vais me préparer pour le Tournoi des Champions en février. Je veux défendre mon titre !

## 💪 Son Setup

- Classe : Scout
- Arme principale : Plasma Rifle
- Arme secondaire : Épée Laser
- Gadget : Bouclier Énergétique

Merci ShadowNinja et bonne chance pour la suite !`,
    image: '/images/shadow-ninja-interview.jpg',
    author: 'JournalArena',
    date: '2025-01-14',
    tags: ['Interview', 'Champion', 'Communauté'],
    views: 9845,
  },
];

export const topPlayers: Player[] = [
  {
    id: '1',
    name: 'ShadowNinja',
    rank: 1,
    wins: 1842,
    matches: 2341,
    level: 94,
  },
  {
    id: '2',
    name: 'ThunderStrike',
    rank: 2,
    wins: 1756,
    matches: 2289,
    level: 91,
  },
  {
    id: '3',
    name: 'PhoenixRising',
    rank: 3,
    wins: 1698,
    matches: 2198,
    level: 89,
  },
  {
    id: '4',
    name: 'CyberWolf',
    rank: 4,
    wins: 1634,
    matches: 2145,
    level: 87,
  },
  {
    id: '5',
    name: 'NeonBlade',
    rank: 5,
    wins: 1587,
    matches: 2087,
    level: 85,
  },
  {
    id: '6',
    name: 'FrostQueen',
    rank: 6,
    wins: 1523,
    matches: 2034,
    level: 83,
  },
  {
    id: '7',
    name: 'DarkKnight',
    rank: 7,
    wins: 1489,
    matches: 1998,
    level: 81,
  },
  {
    id: '8',
    name: 'LaserEagle',
    rank: 8,
    wins: 1445,
    matches: 1956,
    level: 79,
  },
  {
    id: '9',
    name: 'StormBreaker',
    rank: 9,
    wins: 1398,
    matches: 1912,
    level: 77,
  },
  {
    id: '10',
    name: 'CrimsonReaper',
    rank: 10,
    wins: 1367,
    matches: 1876,
    level: 75,
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: '1',
    type: 'image',
    url: '/images/gallery/epic-battle-1.jpg',
    thumbnail: '/images/gallery/epic-battle-1.jpg',
    title: 'Bataille Épique sur Station Orbitale',
    author: 'ShadowNinja',
    category: 'Captures d\'écran',
    description: 'Moment intense du tournoi d\'hiver',
  },
  {
    id: '2',
    type: 'image',
    url: '/images/gallery/neon-warrior.jpg',
    thumbnail: '/images/gallery/neon-warrior.jpg',
    title: 'Collection Néon - Cyber Warrior',
    author: 'ArtTeam',
    category: 'Art Officiel',
    description: 'Design du skin légendaire',
  },
  {
    id: '3',
    type: 'image',
    url: '/images/gallery/lunar-arena.jpg',
    thumbnail: '/images/gallery/lunar-arena.jpg',
    title: 'Arène Lunaire au Coucher de Terre',
    author: 'PhoenixRising',
    category: 'Captures d\'écran',
  },
  {
    id: '4',
    type: 'image',
    url: '/images/gallery/team-victory.jpg',
    thumbnail: '/images/gallery/team-victory.jpg',
    title: 'Victoire d\'Équipe',
    author: 'ThunderStrike',
    category: 'Communauté',
    description: 'Notre première victoire en tournoi !',
  },
  {
    id: '5',
    type: 'image',
    url: '/images/gallery/plasma-rifle.jpg',
    thumbnail: '/images/gallery/plasma-rifle.jpg',
    title: 'Plasma Rifle - Concept Art',
    author: 'ArtTeam',
    category: 'Art Officiel',
  },
  {
    id: '6',
    type: 'image',
    url: '/images/gallery/space-map.jpg',
    thumbnail: '/images/gallery/space-map.jpg',
    title: 'Nouvelle Map Spatiale - Saison 3',
    author: 'DevTeam',
    category: 'Art Officiel',
    description: 'Aperçu de la Station Orbitale',
  },
];

export const serverStats = {
  activePlayers: 24567,
  totalMatches: 1250340,
  totalPlayers: 156789,
  dailyActive: 8934,
};
