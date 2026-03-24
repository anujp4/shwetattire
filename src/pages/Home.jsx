import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import About from "../components/About"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import EditorialSection from "../components/EditorialSection"
import { siteConfig } from "../siteConfig"

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      {siteConfig.portfolioSections.map((s) => (
        <EditorialSection key={s.id} {...s} />
      ))}
      {siteConfig.serviceSections.map((s) => (
        <EditorialSection key={s.id} {...s} />
      ))}
      <About />
      <Contact />
      <Footer />
    </>
  )
}

export default Home
