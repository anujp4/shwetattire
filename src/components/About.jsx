import { siteConfig } from "../siteConfig"

function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About {siteConfig.brandName}</h2>
      <p className="about__text">
        A fashion label focused on customised elegant ethnic and modern silhouettes
        — each piece crafted with attention to fabric, fit, and the story you want
        to tell.
      </p>
    </section>
  )
}

export default About
