# Lycée Mohammed VI d'Excellence — Laâyoune

Prototype Next.js site (ultra-premium, responsive) for the Lycée. Includes Tailwind CSS, Framer Motion, GSAP (dev tools), and stubs for Supabase integration.

Quick start

1. Installer les dépendances

```bash
cd /path/to/lycee
npm install
```

2. Lancer le serveur de développement

```bash
npm run dev
```

Notes
- Le panneau admin est accessible en cliquant 5 fois sur le logo (coin supérieur gauche). Entrez le code: `SITEWEB` puis vous serez redirigé vers `/admin-dashboard`.
- Intégration Supabase / Firebase: configurez vos variables d'environnement et implémentez la persistance dans les fichiers `pages/api/*`.
- Assets (video, images) doivent être ajoutés sous `public/` (`hero.mp4`, `gallery/*.jpg`).

Prochaines améliorations recommandées
- Intégrer Supabase pour stocker images, messages, réservations
- Ajouter authentification sécurisée pour l'admin
- Remplir les pages de contenu réel et optimiser SEO/perf
