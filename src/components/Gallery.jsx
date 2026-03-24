import { siteConfig } from "../siteConfig"

function Gallery() {
  return (
    <section id="collection" className="section section--alt">
      <h2 className="section-title">Latest designs</h2>
      <div className="gallery__grid">
        {siteConfig.collectionImages.map((src, i) => (
          <figure key={src} className="gallery__figure">
            <img
              src={src}
              alt={`${siteConfig.brandName} design ${i + 1}`}
              className="gallery__img"
              loading="lazy"
            />
          </figure>
        ))}
      </div>
      <div className="gallery__cta">
        <a
          className="btn btn--outline"
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on Instagram
        </a>
      </div>
    </section>
  )
}

export default Gallery
