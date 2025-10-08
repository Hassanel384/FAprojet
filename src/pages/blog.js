import React, { useState } from "react"
import { graphql } from "gatsby"
import Layout from "../components/Layout"
import SEO from "../components/SEO"
import PostCard from "../components/PostCard"

/**
 * Page Blog
 * Affiche tous les articles avec pagination
 */
const BlogPage = ({ data }) => {
  const allPosts = data.allWpPost.nodes
  const categories = data.allWpCategory.nodes

  const [selectedCategory, setSelectedCategory] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 9

  // Filtrer les articles par catégorie
  const filteredPosts =
    selectedCategory === "all"
      ? allPosts
      : allPosts.filter((post) =>
          post.categories?.nodes.some(
            (category) => category.slug === selectedCategory
          )
        )

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost)
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)

  const handleCategoryChange = (categorySlug) => {
    setSelectedCategory(categorySlug)
    setCurrentPage(1) // Reset à la première page
  }

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
    // Scroll vers le haut
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <Layout>
      <SEO
        title="Blog"
        description="Découvrez tous nos articles et publications"
      />

      {/* Header du Blog */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">Notre Blog</h1>
            <p className="text-xl text-primary-100">
              Explorez tous nos articles et découvrez nos dernières publications
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Filtres par catégorie */}
        {categories.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Filtrer par catégorie
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleCategoryChange("all")}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === "all"
                    ? "bg-primary-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                Tous ({allPosts.length})
              </button>
              {categories.map((category) => {
                const count = allPosts.filter((post) =>
                  post.categories?.nodes.some((cat) => cat.id === category.id)
                ).length
                return (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.slug)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedCategory === category.slug
                        ? "bg-primary-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {category.name} ({count})
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Grille d'articles */}
        {currentPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {currentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2">
                {/* Bouton Précédent */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    currentPage === 1
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-primary-600 text-white hover:bg-primary-700"
                  }`}
                >
                  Précédent
                </button>

                {/* Numéros de page */}
                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1
                  // Afficher seulement quelques pages autour de la page actuelle
                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    (pageNumber >= currentPage - 1 &&
                      pageNumber <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => handlePageChange(pageNumber)}
                        className={`px-4 py-2 rounded-lg font-medium ${
                          currentPage === pageNumber
                            ? "bg-primary-600 text-white"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        }`}
                      >
                        {pageNumber}
                      </button>
                    )
                  } else if (
                    pageNumber === currentPage - 2 ||
                    pageNumber === currentPage + 2
                  ) {
                    return <span key={pageNumber}>...</span>
                  }
                  return null
                })}

                {/* Bouton Suivant */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    currentPage === totalPages
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-primary-600 text-white hover:bg-primary-700"
                  }`}
                >
                  Suivant
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              Aucun article trouvé dans cette catégorie.
            </p>
          </div>
        )}
      </div>
    </Layout>
  )
}

export const query = graphql`
  query BlogPageQuery {
    allWpPost(sort: { date: DESC }) {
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
    allWpCategory(filter: { count: { gt: 0 } }) {
      nodes {
        id
        name
        slug
        count
      }
    }
  }
`

export default BlogPage
