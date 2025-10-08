# 🚀 Guide de Démarrage Rapide

## Installation en 5 Minutes

### 1️⃣ Installer les dépendances

```bash
npm install
```

### 2️⃣ Configurer WordPress

Modifiez `.env.development` :

```env
WORDPRESS_URL=https://votre-wordpress.com
```

**Important** : Assurez-vous que WPGraphQL est installé sur votre WordPress !

### 3️⃣ Lancer le projet

```bash
npm run develop
```

Ouvrez `http://localhost:8000` 🎉

---

## ⚠️ Prérequis WordPress

Votre WordPress doit avoir :

1. ✅ **WPGraphQL** installé et activé
2. ✅ Au moins quelques articles publiés
3. ✅ Des images à la une sur les articles
4. ✅ Des catégories créées

### Installer WPGraphQL

Dans WordPress :
1. **Extensions > Ajouter**
2. Recherchez "WPGraphQL"
3. **Installer** puis **Activer**

### Vérifier l'installation

Accédez à : `https://votre-wordpress.com/graphql`

Si vous voyez l'interface GraphiQL, c'est bon ! ✅

---

## 🎨 Personnalisation Rapide

### Changer le nom du site

Éditez `src/components/Header.js` ligne 21 :

```javascript
MonSite  →  VotreNom
```

### Changer les couleurs

Éditez `tailwind.config.js` :

```javascript
primary: {
  500: '#8b5cf6',  // Changez cette couleur
}
```

---

## 📝 Scripts Disponibles

```bash
npm run develop    # Développement
npm run build      # Build production
npm run serve      # Tester le build
npm run clean      # Nettoyer le cache
```

---

## 🐛 Problèmes ?

### Erreur "Cannot query field allWpPost"

➡️ WPGraphQL n'est pas installé sur WordPress

### Erreur de connexion

➡️ Vérifiez l'URL dans `.env.development`

### Pas d'articles affichés

➡️ Publiez des articles dans WordPress

---

## 📚 Documentation Complète

- `README.md` - Documentation générale
- `CONFIGURATION.md` - Guide de configuration détaillé

---

**Besoin d'aide ?** Consultez la documentation complète dans README.md
