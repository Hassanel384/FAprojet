# 🚀 Guide de Déploiement

Ce guide explique comment déployer votre site Gatsby + WordPress sur différentes plateformes.

---

## 📋 Avant de Déployer

### 1. Testez le Build Local

```bash
npm run build
npm run serve
```

Vérifiez que tout fonctionne sur `http://localhost:9000`

### 2. Vérifiez les Variables d'Environnement

Créez `.env.production` :

```env
WORDPRESS_URL=https://votre-wordpress.com
```

---

## 🌐 Netlify (Recommandé)

### Déploiement via Git

1. **Poussez votre code sur GitHub/GitLab**

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/votre-username/votre-repo.git
git push -u origin main
```

2. **Connectez-vous à Netlify**
   - Allez sur [netlify.com](https://netlify.com)
   - Cliquez sur "New site from Git"
   - Sélectionnez votre repository

3. **Configuration du Build**
   - Build command : `gatsby build`
   - Publish directory : `public`
   - Node version : `18`

4. **Variables d'Environnement**
   - Allez dans **Site settings > Environment variables**
   - Ajoutez : `WORDPRESS_URL` = `https://votre-wordpress.com`

5. **Déployez !**

### Builds Automatiques avec Webhooks

1. Dans Netlify : **Build & deploy > Build hooks**
2. Créez un hook, copiez l'URL
3. Dans WordPress, installez **WPGatsby**
4. Collez l'URL du webhook dans les réglages
5. Chaque publication déclenchera un build automatique ! 🎉

---

## ▲ Vercel

### Déploiement

1. **Installez Vercel CLI**

```bash
npm i -g vercel
```

2. **Déployez**

```bash
vercel
```

Ou via l'interface web :

1. Allez sur [vercel.com](https://vercel.com)
2. Importez votre repository GitHub
3. Vercel détecte automatiquement Gatsby

### Configuration

**Environment Variables** :
- `WORDPRESS_URL` = `https://votre-wordpress.com`

**Build Settings** :
- Framework Preset : `Gatsby`
- Build Command : `gatsby build`
- Output Directory : `public`

---

## 🎨 Gatsby Cloud (Optimal)

Gatsby Cloud est spécialement conçu pour Gatsby et offre les meilleures performances.

### Déploiement

1. Allez sur [gatsbyjs.com/dashboard](https://www.gatsbyjs.com/dashboard)
2. Cliquez sur **Add a site**
3. Connectez votre repository Git
4. Configurez :
   - **CMS** : WordPress
   - **Environment variables** : `WORDPRESS_URL`

### Webhooks Automatiques

Gatsby Cloud configure automatiquement les webhooks avec WordPress via WPGatsby !

### Preview

Gatsby Cloud offre des previews instantanés des brouillons WordPress.

---

## 🐳 Docker (Avancé)

### Dockerfile

Créez `Dockerfile` :

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

ARG WORDPRESS_URL
ENV WORDPRESS_URL=$WORDPRESS_URL

RUN npm run build

EXPOSE 9000

CMD ["npm", "run", "serve"]
```

### Build et Run

```bash
docker build --build-arg WORDPRESS_URL=https://votre-wordpress.com -t gatsby-wp .
docker run -p 9000:9000 gatsby-wp
```

---

## 🔧 Configuration Avancée

### Optimisation des Builds

Dans `gatsby-config.js`, limitez les articles en développement :

```javascript
{
  resolve: `gatsby-source-wordpress`,
  options: {
    type: {
      Post: {
        limit: process.env.NODE_ENV === `development` ? 50 : null,
      },
    },
  },
}
```

### Cache

Pour des builds plus rapides, activez le cache :

```javascript
develop: {
  hardCacheMediaFiles: true,
  hardCacheData: false,
}
```

---

## 🔄 CI/CD avec GitHub Actions

Créez `.github/workflows/deploy.yml` :

```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
        env:
          WORDPRESS_URL: ${{ secrets.WORDPRESS_URL }}
      - uses: netlify/actions/cli@master
        with:
          args: deploy --prod
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

---

## 📊 Monitoring

### Sentry (Erreurs)

```bash
npm install gatsby-plugin-sentry
```

```javascript
// gatsby-config.js
{
  resolve: "gatsby-plugin-sentry",
  options: {
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
  },
}
```

### Google Analytics

```bash
npm install gatsby-plugin-google-gtag
```

```javascript
{
  resolve: `gatsby-plugin-google-gtag`,
  options: {
    trackingIds: ["GA-TRACKING_ID"],
  },
}
```

---

## 🔐 Sécurité

### Headers de Sécurité (Netlify)

Créez `netlify.toml` :

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### HTTPS

Toutes les plateformes (Netlify, Vercel, Gatsby Cloud) fournissent HTTPS automatiquement via Let's Encrypt.

---

## 🎯 Checklist Avant Production

- [ ] Build local réussi (`npm run build`)
- [ ] Tests sur `localhost:9000`
- [ ] Variables d'environnement configurées
- [ ] WordPress accessible en HTTPS
- [ ] WPGraphQL activé
- [ ] Images optimisées
- [ ] SEO vérifié
- [ ] Analytics configuré (optionnel)
- [ ] Webhooks configurés pour builds auto
- [ ] Domaine personnalisé configuré

---

## 🆘 Dépannage

### Build échoue sur Netlify/Vercel

**Solution** : Vérifiez la version de Node.js (utilisez 18+)

### Timeout pendant le build

**Solution** : Augmentez le timeout dans les settings de la plateforme

### Images ne se chargent pas

**Solution** : Vérifiez que WordPress est accessible publiquement

---

## 📞 Support

- [Netlify Support](https://www.netlify.com/support/)
- [Vercel Support](https://vercel.com/support)
- [Gatsby Cloud Support](https://www.gatsbyjs.com/support/)

---

**Bon déploiement ! 🚀**
