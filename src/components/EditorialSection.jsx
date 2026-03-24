import { siteConfig } from "../siteConfig"

function resolveCtaHref(cta) {
  if (!cta) return null
  if (cta.href === "INSTAGRAM") return siteConfig.instagramUrl
  if (cta.href === "CONTACT") return `mailto:${siteConfig.contactEmail}`
  return cta.href
}

function EditorialSection({ id, alternate, title, paragraphs, images, cta }) {
  const ctaHref = resolveCtaHref(cta)

  return (
    <section id={id} className={`section ${alternate ? "section--alt" : ""}`}>
      <h2 className="section-title">{title}</h2>

      <div className="editorial__body">
        {paragraphs?.map((p, idx) => (
          <p key={idx} className="editorial__paragraph">
            {p}
          </p>
        ))}
      </div>

      {images?.length ? (
        <div className="gallery__grid editorial__grid">
          {images.map((src, i) => (
            <figure key={src + i} className="gallery__figure">
              <img
                src={src}
                alt={`${title} image ${i + 1} by ${siteConfig.brandName}`}
                className="gallery__img"
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      ) : null}

      {ctaHref ? (
        <div className="gallery__cta">
          <a
            className={`btn ${alternate ? "btn--outline" : ""}`}
            href={ctaHref}
            target={cta?.href === "INSTAGRAM" ? "_blank" : undefined}
            rel={cta?.href === "INSTAGRAM" ? "noopener noreferrer" : undefined}
          >
            {cta.label}
          </a>
        </div>
      ) : null}
    </section>
  )
}

export default EditorialSection

