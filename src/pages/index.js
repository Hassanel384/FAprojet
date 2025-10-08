import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/Layout"
import SEO from "../components/SEO"
import PostCard from "../components/PostCard"

/**
 * Page d'accueil
 * Affiche un hero section et les 6 derniers articles
 */
const IndexPage = ({ data }) => {
  const posts = data.allWpPost.nodes

  return (
    <Layout>
      <SEO
        title="Accueil"
        description="Bienvenue sur notre site propulsé par Gatsby et WordPress"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Bienvenue sur MonSite
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Découvrez nos derniers articles et contenus. Un site moderne construit
              avec Gatsby.js et WordPress Headless CMS.
            </p>
            <Link
              to="/blog"
              className="inline-block bg-white text-primary-600 font-bold px-8 py-4 rounded-lg hover:bg-primary-50 transition-colors shadow-lg"
            >
              Découvrir le blog
            </Link>
          </div>
        </div>
      </section>

      {/* Section Articles */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Derniers Articles
          </h2>
          <p className="text-xl text-gray-600">
            Découvrez nos publications les plus récentes
          </p>
        </div>

        {/* Grille d'articles */}
        {posts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Bouton Voir tous les articles */}
            <div className="text-center">
              <Link
                to="/blog"
                className="inline-flex items-center bg-primary-600 text-white font-bold px-8 py-4 rounded-lg hover:bg-primary-700 transition-colors shadow-md"
              >
                Voir tous les articles
                <svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              Aucun article disponible pour le moment.
            </p>
            <p className="text-gray-500 mt-2">
              Vérifiez votre configuration WordPress ou ajoutez du contenu.
            </p>
          </div>
        )}
      </section>

      {/* Section CTA */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Restez informé
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Ne manquez aucune de nos publications. Suivez-nous sur les réseaux
              sociaux ou contactez-nous pour en savoir plus.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-primary-600 text-white font-bold px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export const query = graphql`
  query HomePageQuery {
    allWpPost(sort: { date: DESC }, limit: 6) {
      nodes {
        id
        title
        slug
        excerpt
        date
        author {
          node {
            name
          }
        }
        categories {
          nodes {
            id
            name
            slug
          }
        }
        featuredImage {
          node {
            altText
            localFile {
              childImageSharp {
                gatsbyImageData(
                  width: 800
                  placeholder: BLURRED
                  formats: [AUTO, WEBP, AVIF]
                )
              }
            }
          }
        }
      }
    }
  }
`

export default IndexPage
