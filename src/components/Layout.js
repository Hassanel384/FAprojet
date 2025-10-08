import React from "react"
import Header from "./Header"
import Footer from "./Footer"
import "../styles/global.css"

/**
 * Composant Layout - Wrapper pour toutes les pages
 * Inclut Header et Footer
 * @param {ReactNode} children - Contenu de la page
 */
const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
