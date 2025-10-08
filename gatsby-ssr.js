/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-ssr/
 */

const React = require("react")

/**
 * Add custom elements to the head
 */
exports.onRenderBody = ({ setHeadComponents, setPostBodyComponents }) => {
  // Add custom fonts or scripts here
  setHeadComponents([
    <link
      key="google-fonts-preconnect"
      rel="preconnect"
      href="https://fonts.googleapis.com"
    />,
    <link
      key="google-fonts-gstatic-preconnect"
      rel="preconnect"
      href="https://fonts.gstatic.com"
      crossOrigin="anonymous"
    />,
    <link
      key="google-fonts-inter"
      href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
      rel="stylesheet"
    />,
  ])
}

/**
 * Wrap page element (useful for providers)
 */
exports.wrapPageElement = ({ element, props }) => {
  // You can wrap your pages with providers here
  // Example: return <ThemeProvider>{element}</ThemeProvider>
  return element
}
