# Configuration PostgreSQL — FlowPro

## Option recommandée : Neon (gratuit, compatible Vercel)

### 1. Créer le projet

1. Va sur **https://console.neon.tech**
2. Connecte-toi (GitHub ou email)
3. **Create a project**
   - Name : `flowpro`
   - Region : **Europe (Frankfurt)** ou la plus proche
   - PostgreSQL version : 16 (par défaut)
4. Clique **Create project**

### 2. Récupérer l’URL de connexion

1. Dans le dashboard Neon → **Connection details**
2. Choisis **Prisma** dans le dropdown (ou Connection string)
3. Copie l’URL, format :

```
postgresql://user:password@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require
```

### 3. L’utiliser dans FlowPro

**Local (fichier `.env`) :**

```env
DATABASE_URL="postgresql://user:password@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require"
```

**Vercel :**  
Project → Settings → Environment Variables → ajoute `DATABASE_URL` (Production + Preview + Development)

### 4. Appliquer les migrations

```bash
cd flowpro
cp .env.example .env
# colle DATABASE_URL dans .env

npx prisma generate
npx prisma migrate deploy
```

Vérifier :

```bash
npx prisma studio
```

---

## Alternative : Supabase

1. **https://supabase.com** → New project
2. Settings → Database → **Connection string** → URI
3. Remplace `[YOUR-PASSWORD]` par le mot de passe du projet
4. Même usage avec `DATABASE_URL` + `npx prisma migrate deploy`

---

## Tables créées

| Table | Rôle |
|-------|------|
| User | Comptes + plan Stripe |
| Task | Tâches |
| Email | Boîte mail |
| Post | Posts sociaux |
| Insight | Recherche / veille |
| Account / Session / VerificationToken | NextAuth |
| GoogleAccount / SocialAccount | OAuth |
| PushSubscription | Notifications PWA |
| StripeEvent | Idempotence webhooks |

---

## Dépannage

| Erreur | Solution |
|--------|----------|
| `P1001` Can't reach database | Vérifie `sslmode=require` et que l’IP n’est pas bloquée |
| `P3005` Database schema is not empty | Utilise `migrate deploy` (pas `migrate dev`) en prod |
| Timeout serverless | Sur Neon, active le pooling (URL avec `-pooler` dans l’host) |
