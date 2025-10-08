# Site Gatsby.js avec WordPress Headless CMS

Un site web moderne et performant construit avec **Gatsby.js** et **WordPress** comme CMS headless, utilisant **GraphQL** pour récupérer les données et **Tailwind CSS** pour le styling.

## 🚀 Fonctionnalités

- ✅ **Gatsby.js 5** - Framework React ultra-rapide avec SSG (Static Site Generation)
- ✅ **WordPress Headless** - CMS puissant via GraphQL
- ✅ **Tailwind CSS** - Styling moderne et responsive
- ✅ **Images optimisées** - gatsby-plugin-image pour des performances maximales
- ✅ **SEO optimisé** - Meta tags, Open Graph, sitemap
- ✅ **Design responsive** - Mobile, tablette et desktop
- ✅ **Navigation dynamique** - Menu WordPress intégré
- ✅ **Pagination** - Gestion des articles avec pagination
- ✅ **Filtres par catégories** - Filtrage dynamique des articles
- ✅ **Articles précédent/suivant** - Navigation entre articles

## 📋 Prérequis

- **Node.js** 18+ et npm/yarn
- **WordPress** avec WPGraphQL installé
- **Git** (optionnel)

## 🛠️ Installation

### 1. Cloner ou télécharger le projet

```bash
cd FAprojet
```

### 2. Installer les dépendances

```bash
npm install
# ou
yarn install
```

### 3. Configurer WordPress

Dans votre installation WordPress, installez le plugin **WPGraphQL** :

1. Allez dans **Extensions > Ajouter**
2. Recherchez "WPGraphQL"
3. Installez et activez le plugin

### 4. Configurer l'URL WordPress

Modifiez le fichier `.env.development` et remplacez l'URL par votre URL WordPress :

```env
WORDPRESS_URL=https://votre-wordpress.com
```

**Important** : Assurez-vous que votre WordPress est accessible et que WPGraphQL est activé.

### 5. Lancer le serveur de développement

```bash
npm run develop
# ou
yarn develop
```

Le site sera accessible sur `http://localhost:8000`

L'interface GraphiQL sera disponible sur `http://localhost:8000/___graphql`

## 📁 Structure du Projet

```
FAprojet/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── Header.js       # Navigation avec menu
│   │   ├── Footer.js       # Pied de page
│   │   ├── Layout.js       # Wrapper de mise en page
│   │   ├── PostCard.js     # Carte d'article
│   │   └── SEO.js          # Gestion SEO
│   ├── pages/              # Pages statiques
│   │   ├── index.js        # Page d'accueil
│   │   ├── blog.js         # Liste des articles
│   │   └── 404.js          # Page d'erreur
│   ├── templates/          # Templates dynamiques
│   │   ├── post.js         # Template article
│   │   └── page.js         # Template page
│   └── styles/
│       └── global.css      # Styles globaux Tailwind
├── gatsby-config.js        # Configuration Gatsby
├── gatsby-node.js          # Génération des pages
├── gatsby-browser.js       # APIs navigateur
├── gatsby-ssr.js           # APIs SSR
├── tailwind.config.js      # Configuration Tailwind
├── postcss.config.js       # Configuration PostCSS
├── package.json            # Dépendances
└── .env.development        # Variables d'environnement
```

## 🎨 Personnalisation

### Couleurs

Modifiez les couleurs dans `tailwind.config.js` :

```javascript
colors: {
  primary: {
    50: '#f5f3ff',
    // ... vos couleurs
  },
}
```

### Logo et Titre

Modifiez le logo dans `src/components/Header.js` :

```javascript
<Link to="/" className="text-2xl font-bold">
  VotreNom
</Link>
```

### Menu de Navigation

Personnalisez les liens dans `src/components/Header.js` :

```javascript
const navItems = [
  { name: "Accueil", path: "/" },
  { name: "Blog", path: "/blog" },
  // Ajoutez vos liens
]
```

### Contenu du Footer

Modifiez `src/components/Footer.js` pour personnaliser le pied de page.

## 📝 Scripts Disponibles

```bash
# Développement
npm run develop

# Build de production
npm run build

# Servir le build de production
npm run serve

# Nettoyer le cache
npm run clean
```

## 🔧 Configuration WordPress

### Plugins Requis

1. **WPGraphQL** (obligatoire) - Pour l'API GraphQL
2. **WPGraphQL for Advanced Custom Fields** (optionnel) - Si vous utilisez ACF

### Configuration Recommandée

1. **Permaliens** : Allez dans Réglages > Permaliens et choisissez "Titre de la publication"
2. **Images à la une** : Activez les images à la une pour vos articles
3. **Catégories et Tags** : Créez des catégories pour organiser vos articles

## 🚀 Déploiement

### Netlify

1. Connectez votre repository GitHub
2. Configurez les variables d'environnement :
   - `WORDPRESS_URL=https://votre-wordpress.com`
3. Build command : `gatsby build`
4. Publish directory : `public`

### Vercel

1. Importez votre projet
2. Ajoutez la variable d'environnement `WORDPRESS_URL`
3. Déployez !

### Gatsby Cloud

1. Connectez votre repository
2. Configurez l'URL WordPress
3. Activez les builds automatiques via webhooks

## 🔄 Webhooks (Builds Automatiques)

Pour déclencher un build automatique quand vous publiez un article WordPress :

1. Créez un webhook sur votre plateforme d'hébergement (Netlify, Vercel, etc.)
2. Installez le plugin "WPGatsby" sur WordPress
3. Configurez l'URL du webhook dans les réglages du plugin

## 🐛 Dépannage

### Erreur de connexion WordPress

- Vérifiez que WPGraphQL est installé et activé
- Vérifiez l'URL dans `.env.development`
- Testez l'endpoint GraphQL : `https://votre-wordpress.com/graphql`

### Erreur d'images

- Assurez-vous que les images à la une sont définies
- Vérifiez que `gatsby-plugin-image` est bien installé

### Build échoue

```bash
# Nettoyez le cache
npm run clean

# Réinstallez les dépendances
rm -rf node_modules
npm install

# Relancez le build
npm run develop
```

## 📚 Ressources

- [Documentation Gatsby](https://www.gatsbyjs.com/docs/)
- [Documentation WPGraphQL](https://www.wpgraphql.com/)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [gatsby-source-wordpress](https://github.com/gatsbyjs/gatsby/tree/master/packages/gatsby-source-wordpress)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

MIT

## 👨‍💻 Auteur

Votre Nom - [Votre Site Web](https://votre-site.com)

---

**Bon développement ! 🚀**
