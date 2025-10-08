import React from "react"
import { graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"
import Layout from "../components/Layout"
import SEO from "../components/SEO"

/**
 * Template pour afficher une page WordPress
 */
const PageTemplate = ({ data }) => {
  const page = data.wpPage
  const image = getImage(page.featuredImage?.node?.localFile)

  return (
    <Layout>
      <SEO
        title={page.title}
        description={page.excerpt?.replace(/<[^>]*>/g, "").substring(0, 160)}
        image={page.featuredImage?.node?.localFile?.publicURL}
      />

      <article className="bg-white">
        {/* Image à la une (optionnelle) */}
        {image && (
          <div className="w-full h-80 overflow-hidden">
            <GatsbyImage
              image={image}
              alt={page.featuredImage?.node?.altText || page.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Contenu de la page */}
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Titre */}
            <h1
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-8"
              dangerouslySetInnerHTML={{ __html: page.title }}
            />

            {/* Contenu */}
            <div
              className="wp-content prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          </div>
        </div>
      </article>
    </Layout>
  )
}

export const query = graphql`
  query PageBySlug($id: String!) {
    wpPage(id: { eq: $id }) {
      id
      title
      content
      excerpt
      slug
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

export default PageTemplate
