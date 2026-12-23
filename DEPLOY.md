# Déploiement FlowPro — Guide professionnel

## Prérequis (à faire une seule fois)

1. Compte [Vercel](https://vercel.com) (idéalement connecté à GitHub)
2. Base PostgreSQL gratuite :
   - [Neon](https://console.neon.tech) → Create project → copier `DATABASE_URL`
   - ou [Supabase](https://supabase.com) → Project Settings → Database → Connection string (URI)
3. Clés API :
   - OpenAI : https://platform.openai.com/api-keys
   - Stripe (mode test) : https://dashboard.stripe.com/test/apikeys
   - VAPID : exécuter localement `npx web-push generate-vapid-keys`

---

## Étape 1 — Importer sur Vercel

1. Ouvre **https://vercel.com/new**
2. Clique **Import Git Repository**
3. Choisis **Miante84/flowpro** (autorise l’accès au repo si demandé)
4. Framework Preset : **Next.js** (auto)
5. Root Directory : laisser vide
6. **Ne clique pas encore Deploy** → clique **Environment Variables**

---

## Étape 2 — Variables d’environnement

Ajoute chaque variable pour **Production**, **Preview** et **Development** :

| Key | Value |
|-----|--------|
| `DATABASE_URL` | `postgresql://...` (Neon ou Supabase) |
| `NEXTAUTH_SECRET` | sortie de `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `https://flowpro-xxx.vercel.app` (à mettre à jour après le 1er deploy) |
| `OPENAI_API_KEY` | `sk-...` |
| `STRIPE_SECRET_KEY` | `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` (après création du webhook) |
| `STRIPE_PRICE_PRO` | `price_...` |
| `STRIPE_PRICE_ENTERPRISE` | `price_...` |
| `VAPID_PUBLIC_KEY` | clé publique web-push |
| `VAPID_PRIVATE_KEY` | clé privée web-push |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | = même valeur que VAPID_PUBLIC_KEY |
| `TAVILY_API_KEY` | optionnel |

Puis **Deploy**.

---

## Étape 3 — Migrations Prisma

Après le premier deploy réussi (ou en local avec la même `DATABASE_URL`) :

```bash
export DATABASE_URL="postgresql://..."
npx prisma migrate deploy
```

Ou via Prisma Data Platform / Neon SQL si tu préfères coller le SQL généré.

---

## Étape 4 — Finaliser NEXTAUTH_URL + Stripe

1. Dans Vercel → Settings → Domains, copie l’URL de prod
2. Mets à jour `NEXTAUTH_URL` = `https://ton-domaine.vercel.app`
3. Redeploy
4. Stripe Dashboard → Developers → Webhooks → Add endpoint :
   - URL : `https://ton-domaine.vercel.app/api/stripe/webhook`
   - Events : `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid`, `invoice.payment_failed`
5. Copie le Signing secret dans `STRIPE_WEBHOOK_SECRET` → Redeploy

---

## Checklist post-deploy

- [ ] Page d’accueil charge (landing)
- [ ] `/register` crée un compte
- [ ] `/login` fonctionne
- [ ] Dashboard accessible
- [ ] Stripe checkout (mode test) ouvre une session
- [ ] Webhook Stripe reçoit les events (Dashboard → Webhooks → logs)

---

## Notes techniques

- `vercel.json` force la région **cdg1** (Paris)
- `postinstall` + `build` exécutent `prisma generate`
- Le middleware NextAuth protège les routes app (hors api/login/register)
- PWA : tester en production HTTPS uniquement
