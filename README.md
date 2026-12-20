# FlowPro — SaaS de productivité tout-en-un

Plateforme complète de productivité propulsée par l'IA : tâches, e-mails, recherche & insights, réseaux sociaux.

**Stack** : Next.js 14 • TypeScript • Tailwind • Prisma • NextAuth • Stripe • OpenAI • PWA

## Fonctionnalités

- **Dashboard** — Vue d'ensemble et accès rapides
- **Tâches** — Gestion intelligente avec priorités et tags
- **E-mails** — Inbox unifiée + réponses générées par IA
- **Recherche** — Insights sectoriels et veille concurrentielle
- **Social** — Création et programmation de posts (LinkedIn, Twitter, Instagram)
- **Abonnements** — Plans Free / Pro / Enterprise via Stripe
- **PWA** — Installable + notifications push
- **Thème** — Mode clair / sombre

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer l'environnement
cp .env.example .env
# Éditer .env avec vos clés (DATABASE_URL, NEXTAUTH_SECRET, OPENAI_API_KEY, etc.)

# 3. Base de données
npx prisma generate
npx prisma migrate dev --name init

# 4. Lancer en développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000)

## Variables d'environnement

Voir `.env.example` pour la liste complète.

Principales :
- `DATABASE_URL` — PostgreSQL (Neon / Supabase recommandé)
- `NEXTAUTH_SECRET` — `openssl rand -base64 32`
- `NEXTAUTH_URL` — URL de l'app
- `OPENAI_API_KEY`
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_PRO`, `STRIPE_PRICE_ENTERPRISE`
- Clés VAPID pour les push notifications
- Clés Google / LinkedIn / Twitter (optionnel)

## Déploiement

### Vercel (recommandé)

1. Connecter le dépôt GitHub
2. Ajouter les variables d'environnement
3. Utiliser une base PostgreSQL (Neon ou Supabase)
4. Déployer

Générer les clés VAPID :
```bash
npx web-push generate-vapid-keys
```

## Structure du projet

```
app/
  (marketing)/     → Landing page publique
  (app)/           → Application protégée (dashboard, tasks, emails, research, social)
  api/             → Routes API (auth, ai, stripe, push, tasks...)
components/        → UI réutilisable (Sidebar, ThemeToggle, InstallPrompt...)
lib/               → Utilitaires (prisma, auth, openai, stripe, data mock...)
prisma/            → Schéma de base de données
public/            → PWA (manifest, service worker, icons)
```

## Licence

Projet privé — FlowPro v5.2
