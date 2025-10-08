# Guide de Configuration Détaillé

## 🎯 Configuration WordPress

### 1. Installation de WPGraphQL

#### Via l'interface WordPress
1. Connectez-vous à votre admin WordPress
2. Allez dans **Extensions > Ajouter**
3. Recherchez "WPGraphQL"
4. Cliquez sur **Installer** puis **Activer**

#### Via WP-CLI
```bash
wp plugin install wp-graphql --activate
```

### 2. Vérification de l'installation

Accédez à : `https://votre-wordpress.com/graphql`

Vous devriez voir l'interface GraphiQL.

### 3. Configuration des Permaliens

1. Allez dans **Réglages > Permaliens**
2. Sélectionnez **Titre de la publication**
3. Enregistrez

### 4. Activation des Images à la Une

1. Allez dans **Apparence > Personnaliser**
2. Ou ajoutez ce code dans `functions.php` de votre thème :

```php
add_theme_support('post-thumbnails');
```

### 5. Création de Contenu de Test

#### Créer des Catégories
1. **Articles > Catégories**
2. Créez au moins 3-4 catégories (ex: Technologie, Design, Business)

#### Créer des Articles
1. **Articles > Ajouter**
2. Remplissez :
   - Titre
   - Contenu (avec images, titres, listes)
   - Image à la une
   - Catégories
   - Tags
3. Publiez au moins 10 articles pour tester la pagination

#### Créer des Pages
1. **Pages > Ajouter**
2. Créez des pages comme :
   - À propos
   - Contact
   - Mentions légales

## 🔧 Configuration Gatsby

### 1. Variables d'Environnement

Créez un fichier `.env.development` :

```env
WORDPRESS_URL=https://votre-wordpress.com
```

Pour la production, créez `.env.production` :

```env
WORDPRESS_URL=https://votre-wordpress.com
```

### 2. Test de la Connexion

Lancez le développement :

```bash
npm run develop
```

Vérifiez les logs. Vous devriez voir :
```
success source and transform nodes - X.XXXs
✅ X articles créés avec succès
✅ X pages créées avec succès
```

### 3. Explorer GraphQL

Ouvrez `http://localhost:8000/___graphql`

Testez cette requête :

```graphql
query {
  allWpPost {
    nodes {
      title
      slug
      excerpt
    }
  }
}
```

## 🎨 Personnalisation du Design

### 1. Modifier les Couleurs

Éditez `tailwind.config.js` :

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#faf5ff',
        100: '#f3e8ff',
        200: '#e9d5ff',
        300: '#d8b4fe',
        400: '#c084fc',
        500: '#a855f7',  // Couleur principale
        600: '#9333ea',
        700: '#7e22ce',
        800: '#6b21a8',
        900: '#581c87',
      },
    },
  },
}
```

### 2. Modifier les Polices

Éditez `gatsby-ssr.js` pour changer la police Google Fonts :

```javascript
<link
  href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

Puis dans `tailwind.config.js` :

```javascript
fontFamily: {
  sans: ['Poppins', 'system-ui', 'sans-serif'],
},
```

### 3. Ajouter un Logo

1. Placez votre logo dans `src/images/logo.png`
2. Modifiez `src/components/Header.js` :

```javascript
import logo from "../images/logo.png"

// Dans le composant
<Link to="/" className="flex items-center">
  <img src={logo} alt="Logo" className="h-10" />
</Link>
```

## 🔌 Plugins WordPress Recommandés

### Essentiels
- **WPGraphQL** - API GraphQL (obligatoire)
- **Yoast SEO** - Optimisation SEO
- **WPGraphQL for Yoast SEO** - Expose les données Yoast dans GraphQL

### Optionnels
- **Advanced Custom Fields (ACF)** - Champs personnalisés
- **WPGraphQL for ACF** - Expose ACF dans GraphQL
- **WPGatsby** - Builds automatiques et preview
- **WP Fastest Cache** - Cache pour WordPress

## 🚀 Optimisations

### 1. Images

Les images sont automatiquement optimisées avec `gatsby-plugin-image`.

Pour de meilleures performances WordPress :
- Installez **Smush** ou **ShortPixel** pour compresser les images
- Utilisez des images WebP

### 2. Cache

Le cache Gatsby est dans `.cache/`. Pour le nettoyer :

```bash
npm run clean
```

### 3. Build de Production

```bash
npm run build
npm run serve
```

Testez sur `http://localhost:9000`

## 🔐 Sécurité

### 1. Protéger WordPress

- Utilisez HTTPS
- Installez **Wordfence** ou **Sucuri**
- Limitez les tentatives de connexion
- Gardez WordPress et les plugins à jour

### 2. Variables d'Environnement

Ne commitez JAMAIS `.env.development` ou `.env.production` !

Ajoutez-les à `.gitignore` (déjà fait).

## 🌐 CORS (si nécessaire)

Si vous avez des erreurs CORS, ajoutez dans `wp-config.php` :

```php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
```

Ou installez le plugin **WP CORS**.

## 📊 Analytics (Optionnel)

### Google Analytics

1. Installez le plugin :

```bash
npm install gatsby-plugin-google-gtag
```

2. Ajoutez dans `gatsby-config.js` :

```javascript
{
  resolve: `gatsby-plugin-google-gtag`,
  options: {
    trackingIds: [
      "GA-TRACKING_ID",
    ],
  },
},
```

## 🔄 Webhooks pour Builds Automatiques

### Netlify

1. Allez dans **Build & deploy > Build hooks**
2. Créez un hook, copiez l'URL
3. Dans WordPress, installez **WPGatsby**
4. Collez l'URL du webhook dans les réglages

### Vercel

1. Allez dans **Settings > Git > Deploy Hooks**
2. Créez un hook
3. Configurez dans WordPress

## 📱 PWA (Progressive Web App)

Pour transformer le site en PWA :

```bash
npm install gatsby-plugin-manifest gatsby-plugin-offline
```

Ajoutez dans `gatsby-config.js` :

```javascript
{
  resolve: `gatsby-plugin-manifest`,
  options: {
    name: `Mon Site`,
    short_name: `MonSite`,
    start_url: `/`,
    background_color: `#ffffff`,
    theme_color: `#663399`,
    display: `standalone`,
    icon: `src/images/icon.png`,
  },
},
`gatsby-plugin-offline`,
```

## 🐛 Problèmes Courants

### "Cannot query field allWpPost"

**Solution** : WPGraphQL n'est pas installé ou l'URL est incorrecte.

### Images ne s'affichent pas

**Solution** : Vérifiez que les images à la une sont définies dans WordPress.

### Build très lent

**Solution** : 
- Limitez le nombre d'articles en développement
- Activez `hardCacheMediaFiles` dans gatsby-config.js

### Erreur de mémoire

**Solution** :
```bash
NODE_OPTIONS=--max-old-space-size=4096 gatsby build
```

## 📞 Support

Pour toute question, consultez :
- [Documentation Gatsby](https://www.gatsbyjs.com/docs/)
- [Forum WPGraphQL](https://github.com/wp-graphql/wp-graphql/discussions)
- [Discord Gatsby](https://gatsby.dev/discord)

---

**Bonne configuration ! 🎉**
