import React from "react"
import { Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

/**
 * Composant PostCard - Carte d'article réutilisable
 * @param {Object} post - Données de l'article WordPress
 */
const PostCard = ({ post }) => {
  const image = getImage(post.featuredImage?.node?.localFile)
  const excerpt = post.excerpt?.replace(/<[^>]*>/g, "").substring(0, 150) + "..."

  // Formater la date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString("fr-FR", options)
  }

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
      {/* Image à la une */}
      {image ? (
        <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
          <GatsbyImage
            image={image}
            alt={post.featuredImage?.node?.altText || post.title}
            className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-300"
          />
        </Link>
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
          <span className="text-white text-4xl font-bold">
            {post.title.charAt(0)}
          </span>
        </div>
      )}

      {/* Contenu de la carte */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Catégories */}
        {post.categories?.nodes && post.categories.nodes.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {post.categories.nodes.slice(0, 2).map((category) => (
              <span
                key={category.id}
                className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full"
              >
                {category.name}
              </span>
            ))}
          </div>
        )}

        {/* Titre */}
        <Link to={`/blog/${post.slug}`}>
          <h3
            className="text-xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition-colors line-clamp-2"
            dangerouslySetInnerHTML={{ __html: post.title }}
          />
        </Link>

        {/* Extrait */}
        <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{excerpt}</p>

        {/* Meta informations */}
        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
          <span className="flex items-center">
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
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {formatDate(post.date)}
          </span>

          {post.author?.node?.name && (
            <span className="flex items-center">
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
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              {post.author.node.name}
            </span>
          )}
        </div>

        {/* Bouton Lire la suite */}
        <Link
          to={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold transition-colors"
        >
          Lire la suite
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
        </Link>
      </div>
    </article>
  )
}

export default PostCard
