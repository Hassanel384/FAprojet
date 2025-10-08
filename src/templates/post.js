import React from "react"
import { graphql, Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import Layout from "../components/Layout"
import SEO from "../components/SEO"

/**
 * Template pour afficher un article WordPress
 */
const PostTemplate = ({ data, pageContext }) => {
  const post = data.wpPost
  const { previous, next } = pageContext
  const image = getImage(post.featuredImage?.node?.localFile)

  // Formater la date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString("fr-FR", options)
  }

  return (
    <Layout>
      <SEO
        title={post.title}
        description={post.excerpt?.replace(/<[^>]*>/g, "").substring(0, 160)}
        image={post.featuredImage?.node?.localFile?.publicURL}
        article={true}
      />

      <article className="bg-white">
        {/* Image à la une */}
        {image && (
          <div className="w-full h-96 overflow-hidden">
            <GatsbyImage
              image={image}
              alt={post.featuredImage?.node?.altText || post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Contenu de l'article */}
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Catégories */}
            {post.categories?.nodes && post.categories.nodes.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.categories.nodes.map((category) => (
                  <span
                    key={category.id}
                    className="text-sm font-semibold text-primary-600 bg-primary-50 px-4 py-2 rounded-full"
                  >
                    {category.name}
                  </span>
                ))}
              </div>
            )}

            {/* Titre */}
            <h1
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              dangerouslySetInnerHTML={{ __html: post.title }}
            />

            {/* Meta informations */}
            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 pb-8 border-b border-gray-200">
              {/* Auteur */}
              {post.author?.node?.name && (
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span className="font-medium">{post.author.node.name}</span>
                </div>
              )}

              {/* Date */}
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>{formatDate(post.date)}</span>
              </div>

              {/* Temps de lecture estimé */}
              {post.content && (
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>
                    {Math.ceil(post.content.split(" ").length / 200)} min de lecture
                  </span>
                </div>
              )}
            </div>

            {/* Contenu de l'article */}
            <div
              className="wp-content prose prose-lg max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags */}
            {post.tags?.nodes && post.tags.nodes.length > 0 && (
              <div className="mb-12 pb-12 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.nodes.map((tag) => (
                    <span
                      key={tag.id}
                      className="text-sm text-gray-700 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors"
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation vers articles précédent/suivant */}
            <nav className="flex flex-col md:flex-row justify-between gap-6">
              {previous && (
                <Link
                  to={`/blog/${previous.slug}`}
                  className="flex-1 group bg-gray-50 p-6 rounded-lg hover:bg-primary-50 transition-colors"
                >
                  <div className="text-sm text-gray-600 mb-2 flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                    Article précédent
                  </div>
                  <h4
                    className="text-lg font-bold text-gray-900 group-hover:text-primary-600"
                    dangerouslySetInnerHTML={{ __html: previous.title }}
                  />
                </Link>
              )}

              {next && (
                <Link
                  to={`/blog/${next.slug}`}
                  className="flex-1 group bg-gray-50 p-6 rounded-lg hover:bg-primary-50 transition-colors text-right"
                >
                  <div className="text-sm text-gray-600 mb-2 flex items-center justify-end">
                    Article suivant
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                  <h4
                    className="text-lg font-bold text-gray-900 group-hover:text-primary-600"
                    dangerouslySetInnerHTML={{ __html: next.title }}
                  />
                </Link>
              )}
            </nav>

            {/* Bouton retour au blog */}
            <div className="mt-12 text-center">
              <Link
                to="/blog"
                className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Retour au blog
              </Link>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  )
}

export const query = graphql`
  query PostBySlug($id: String!) {
    wpPost(id: { eq: $id }) {
      id
      title
      content
      excerpt
      date
      slug
      author {
        node {
          name
          description
        }
      }
      categories {
        nodes {
          id
          name
          slug
        }
      }
      tags {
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
            publicURL
            childImageSharp {
              gatsbyImageData(
                width: 1200
                placeholder: BLURRED
                formats: [AUTO, WEBP, AVIF]
              )
            }
          }
        }
      }
    }
  }
`

export default PostTemplate
