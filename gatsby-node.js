const path = require("path")

/**
 * Génère automatiquement les pages pour les articles et pages WordPress
 */
exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions

  // Template pour les articles
  const postTemplate = path.resolve(`./src/templates/post.js`)
  // Template pour les pages
  const pageTemplate = path.resolve(`./src/templates/page.js`)

  // Récupérer tous les articles WordPress
  const postsResult = await graphql(`
    query {
      allWpPost(sort: { date: DESC }) {
        nodes {
          id
          slug
          uri
        }
      }
    }
  `)

  if (postsResult.errors) {
    reporter.panicOnBuild(
      `Erreur lors de la récupération des articles WordPress`,
      postsResult.errors
    )
    return
  }

  const posts = postsResult.data.allWpPost.nodes

  // Créer une page pour chaque article
  if (posts.length > 0) {
    posts.forEach((post, index) => {
      const previousPostId = index === 0 ? null : posts[index - 1].id
      const nextPostId = index === posts.length - 1 ? null : posts[index + 1].id

      createPage({
        path: `/blog/${post.slug}`,
        component: postTemplate,
        context: {
          id: post.id,
          previousPostId,
          nextPostId,
          previous: index === 0 ? null : posts[index - 1],
          next: index === posts.length - 1 ? null : posts[index + 1],
        },
      })
    })

    reporter.info(`✅ ${posts.length} articles créés avec succès`)
  }

  // Récupérer toutes les pages WordPress
  const pagesResult = await graphql(`
    query {
      allWpPage {
        nodes {
          id
          slug
          uri
        }
      }
    }
  `)

  if (pagesResult.errors) {
    reporter.panicOnBuild(
      `Erreur lors de la récupération des pages WordPress`,
      pagesResult.errors
    )
    return
  }

  const pages = pagesResult.data.allWpPage.nodes

  // Créer une page pour chaque page WordPress
  if (pages.length > 0) {
    pages.forEach((page) => {
      createPage({
        path: `/${page.slug}`,
        component: pageTemplate,
        context: {
          id: page.id,
        },
      })
    })

    reporter.info(`✅ ${pages.length} pages créées avec succès`)
  }
}

/**
 * Configuration du schéma GraphQL
 * Permet de gérer les champs optionnels
 */
exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions

  createTypes(`
    type WpPost implements Node {
      featuredImage: WpNodeWithFeaturedImageToMediaItemConnectionEdge
      author: WpNodeWithAuthorToUserConnectionEdge
      categories: WpPostToCategoryConnection
      tags: WpPostToTagConnection
    }

    type WpPage implements Node {
      featuredImage: WpNodeWithFeaturedImageToMediaItemConnectionEdge
    }
  `)
}

/**
 * Gestion des erreurs de build
 */
exports.onCreatePage = ({ page, actions }) => {
  const { createPage, deletePage } = actions

  // Vous pouvez ajouter ici une logique personnalisée pour certaines pages
  // Par exemple, pour créer des pages protégées ou avec des contextes spéciaux
}

/**
 * Configuration pour améliorer les performances de build
 */
exports.onCreateWebpackConfig = ({ actions, stage, plugins }) => {
  if (stage === "build-javascript" || stage === "develop") {
    actions.setWebpackConfig({
      plugins: [
        plugins.provide({
          process: "process/browser",
        }),
      ],
    })
  }
}
