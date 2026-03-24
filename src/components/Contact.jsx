import { siteConfig } from "../siteConfig"

function Contact() {
  const mailto = `mailto:${siteConfig.contactEmail}`

  function handleSubmit(e) {
    e.preventDefault()
    const fd = new FormData(e.target)
    const name = String(fd.get("name") || "").trim()
    const message = String(fd.get("message") || "").trim()
    const subject = encodeURIComponent("Enquiry from SHWETATTIRE website")
    const body = encodeURIComponent(
      message ? `${message}\n\n— ${name || "Guest"}` : `— ${name || "Guest"}`,
    )
    window.location.href = `${mailto}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section section--alt">
      <h2 className="section-title">Get your custom outfit</h2>
      <div className="contact__grid">
        <div className="contact__card">
          <h3>Email</h3>
          <p>
            For orders and enquiries, reach us at{" "}
            <a className="contact__email" href={mailto}>
              {siteConfig.contactEmail}
            </a>
            .
          </p>
          <a className="btn" href={mailto}>
            Open email
          </a>
        </div>
        <div className="contact__card">
          <h3>Instagram</h3>
          <p>See the latest work and send a direct message.</p>
          <a
            className="btn btn--outline"
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            DM on Instagram
          </a>
          <form className="contact__form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" />
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows={4} />
            <button type="submit" className="btn btn--outline">
              Compose email
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
