import { siteConfig } from "../siteConfig"

function Footer() {
  const mailto = `mailto:${siteConfig.contactEmail}`

  return (
    <footer className="footer">
      <div className="footer__top section">
        <div className="footer__grid">
          <div>
            <h3 className="footer__heading">{siteConfig.brandName}</h3>
            <p className="footer__text">
              Customised elegant ethnic and modern silhouettes, crafted with care.
            </p>
          </div>
          <div>
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list footer__list--explore">
              {siteConfig.footerExploreLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer__heading">Connect</h3>
            <ul className="footer__list">
              <li>
                <a href={mailto}>{siteConfig.contactEmail}</a>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__map-wrap">
        <iframe
          className="footer__map"
          title="SHWETATTIRE location map"
          src={siteConfig.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <div className="footer__bottom">
        <p className="footer__copy">
          © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
