require("dotenv").config({
  path: `.env.${process.env.NODE_ENV}`,
})

module.exports = {
  siteMetadata: {
    title: `Mon Site Gatsby WordPress`,
    description: `Un site moderne construit avec Gatsby.js et WordPress Headless CMS`,
    author: `@votrecompte`,
    siteUrl: `https://votre-site.com`,
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-postcss`,
    {
      resolve: `gatsby-source-wordpress`,
      options: {
        url: process.env.WORDPRESS_URL 
          ? `${process.env.WORDPRESS_URL}/graphql`
          : `https://mon-wordpress.com/graphql`,
        schema: {
          timeout: 60000,
          perPage: 20,
          requestConcurrency: 5,
        },
        develop: {
          hardCacheMediaFiles: true,
          hardCacheData: false,
        },
        type: {
          Post: {
            limit: process.env.NODE_ENV === `development` ? 50 : null,
          },
        },
        verbose: true,
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Gatsby WordPress Site`,
        short_name: `GatsbyWP`,
        start_url: `/`,
        background_color: `#ffffff`,
        theme_color: `#663399`,
        display: `minimal-ui`,
        icon: `src/images/icon.png`, // Créez cette image ou commentez cette ligne
      },
    },
  ],
}
