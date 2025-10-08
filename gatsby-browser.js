/**
 * Implement Gatsby's Browser APIs in this file.
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-browser/
 */

// Import global styles
import "./src/styles/global.css"

/**
 * Scroll to top on route change
 */
export const shouldUpdateScroll = ({
  routerProps: { location },
  getSavedScrollPosition,
}) => {
  const currentPosition = getSavedScrollPosition(location)
  
  // Scroll to top on new page
  window.scrollTo(0, 0)
  
  return false
}

/**
 * Log page views for analytics (optional)
 */
export const onRouteUpdate = ({ location, prevLocation }) => {
  // You can add analytics tracking here
  // Example: gtag('config', 'GA_MEASUREMENT_ID', { page_path: location.pathname })
}

/**
 * Handle client entry
 */
export const onClientEntry = () => {
  // IntersectionObserver polyfill for gatsby-image (Safari, IE)
  if (typeof window.IntersectionObserver === `undefined`) {
    import(`intersection-observer`)
  }
}
