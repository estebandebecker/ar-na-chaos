# Arena Chaos - Site Web Officiel

Site web complet et moderne pour présenter les événements et actualités du jeu Roblox **Arena Chaos**.

## 🎮 Fonctionnalités

### Pages Principales
- **🏠 Accueil** : Hero banner, statistiques du serveur, événements à venir, dernières actualités
- **📅 Événements** : Calendrier interactif avec filtres par statut et type
- **📰 Actualités** : Blog complet avec articles détaillés et sidebar
- **🖼️ Galerie** : Grille de médias avec filtres par catégorie
- **👥 Communauté** : Classement des joueurs et statistiques du serveur

### Caractéristiques
✅ Design gaming futuriste avec thème noir/néon/violet/rose  
✅ Entièrement responsive (desktop, tablet, mobile)  
✅ Animations fluides et effets visuels modernes  
✅ Navigation intuitive avec header fixe  
✅ Contenu en français avec données fictives réalistes  
✅ Support du mode sombre  
✅ Optimisé pour les performances  

## 🛠️ Stack Technique

- **Framework** : Next.js 16 (App Router)
- **UI Library** : React 19
- **Language** : TypeScript
- **Styling** : Tailwind CSS 4
- **Icons** : Lucide React
- **Fonts** : Orbitron (titres), Inter (corps de texte)

## 📁 Structure du Projet

```
/
├── app/
│   ├── page.tsx                    # Page d'accueil
│   ├── layout.tsx                  # Layout principal
│   ├── globals.css                 # Styles globaux
│   ├── evenements/
│   │   └── page.tsx                # Page des événements
│   ├── actualites/
│   │   ├── page.tsx                # Liste des actualités
│   │   └── [slug]/
│   │       └── page.tsx            # Article individuel
│   ├── galerie/
│   │   └── page.tsx                # Page galerie
│   └── communaute/
│       └── page.tsx                # Page communauté
├── components/
│   ├── Header.tsx                  # Header avec navigation
│   └── Footer.tsx                  # Footer avec liens
├── lib/
│   └── data.ts                     # Données fictives (événements, news, joueurs)
└── public/
    └── images/                     # Images du site
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation
```bash
npm install
```

### Développement
```bash
npm run dev
```
Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

### Build Production
```bash
npm run build
npm start
```

## 🎨 Design

### Palette de Couleurs
- **Fond** : Noir (#000000)
- **Texte** : Blanc (#ffffff) et gris
- **Accents** : Purple (#9333ea) et Pink (#ec4899)
- **Effets** : Gradients purple-to-pink

### Typographie
- **Titres** : Orbitron (futuriste, gaming)
- **Corps** : Inter (lisible, moderne)

### Animations
- Hover effects sur les cartes
- Transitions fluides
- Glow effects animés
- Scale transforms subtils

## 📄 Pages en Détail

### Page d'Accueil
- Hero section avec CTA
- 4 statistiques du serveur
- 3 événements à venir
- 3 dernières actualités
- Section "Pourquoi Arena Chaos ?"
- CTA final

### Page Événements
- Système de filtres (statut et type)
- Cartes d'événements avec informations complètes
- Barre de progression des participants
- Badges de statut et type
- Boutons d'action contextuels

### Page Actualités
- Liste complète des articles
- Sidebar avec articles populaires et tags
- Tags cliquables
- Métadonnées (auteur, date, vues)

### Article Individuel
- Contenu complet de l'article
- Navigation précédent/suivant
- Articles similaires dans sidebar
- Boutons de partage
- CTA pour rejoindre le jeu

### Page Galerie
- Grille responsive de médias
- Filtres par catégorie
- Hover overlay avec action
- CTA pour soumettre des créations

### Page Communauté
- Statistiques globales du serveur
- Podium top 3 joueurs (avec médailles)
- Tableau du top 10
- Statistiques détaillées par joueur
- CTAs Discord et Forum

## 🔧 Personnalisation

### Ajouter un Événement
Modifier `/lib/data.ts` et ajouter un objet dans le tableau `events` :

```typescript
{
  id: 'unique-id',
  title: 'Titre de l\'événement',
  description: 'Description...',
  date: '2025-02-01',
  time: '20:00',
  location: 'Nom du serveur',
  status: 'upcoming', // 'upcoming' | 'ongoing' | 'finished'
  type: 'tournament', // 'tournament' | 'special-battle' | 'community' | 'seasonal'
  participants: 50,
  maxParticipants: 100,
}
```

### Ajouter une Actualité
Modifier `/lib/data.ts` et ajouter un objet dans le tableau `newsArticles` :

```typescript
{
  id: 'unique-id',
  slug: 'url-slug',
  title: 'Titre de l\'article',
  excerpt: 'Résumé court...',
  content: 'Contenu complet en markdown...',
  author: 'Nom auteur',
  date: '2025-01-20',
  tags: ['Tag1', 'Tag2'],
  views: 1000,
}
```

## 📱 Responsive Design

Le site est entièrement responsive avec breakpoints :
- **Mobile** : < 768px
- **Tablet** : 768px - 1024px
- **Desktop** : > 1024px

## 🌐 Déploiement

Le site peut être déployé sur :
- **Vercel** (recommandé pour Next.js)
- **Netlify**
- **AWS Amplify**
- Tout hébergeur supportant Node.js

### Déploiement Vercel
```bash
npm install -g vercel
vercel
```

## 📝 TODO / Améliorations Futures

- [ ] Intégration API Roblox pour données en temps réel
- [ ] Système d'authentification
- [ ] Inscription aux événements
- [ ] Commentaires sur les articles
- [ ] Upload de médias dans la galerie
- [ ] Système de recherche
- [ ] Support multilingue
- [ ] Mode clair/sombre toggle
- [ ] Newsletter subscription
- [ ] Intégration Discord

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou pull request.

## 📄 Licence

Ce projet est un exemple de démonstration pour Arena Chaos (jeu fictif Roblox).

## 🎯 Objectifs Atteints

✅ Site web complet et moderne  
✅ Interface gaming futuriste  
✅ Toutes les pages implémentées et navigables  
✅ Design responsive sur tous les appareils  
✅ Navigation fluide  
✅ Données affichées correctement  
✅ Animations subtiles et polish  
✅ Mode sombre parfaitement intégré  
✅ Code structuré et maintenable  
✅ Performance optimisée  

---

**Développé avec ❤️ pour la communauté Arena Chaos**
