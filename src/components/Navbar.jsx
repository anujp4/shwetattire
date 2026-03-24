import { useState } from "react"
import logo from "../assets/AppLogo.jpeg"
import { siteConfig } from "../siteConfig"

function Navbar() {
  const [open, setOpen] = useState(false)
  const [portfolioOpen, setPortfolioOpen] = useState(false)

  function closeMenu() {
    setOpen(false)
    setPortfolioOpen(false)
  }

  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#top" className="nav__brand" onClick={closeMenu}>
          <img
            src={logo}
            alt={siteConfig.brandName}
            className="nav__logo"
            width={48}
            height={48}
          />
          <span className="nav__wordmark">{siteConfig.brandName}</span>
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => {
            setOpen((o) => !o)
            setPortfolioOpen(false)
          }}
        >
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
        </button>

        <nav className={`nav__links ${open ? "nav__links--open" : ""}`} aria-label="Primary">
          {siteConfig.nav.map((item) => {
            if ("children" in item) {
              return (
                <div
                  key={item.label}
                  className={`nav__dropdown ${portfolioOpen ? "nav__dropdown--open" : ""}`}
                >
                  <button
                    type="button"
                    className="nav__link nav__dropdown-trigger"
                    aria-expanded={portfolioOpen}
                    onClick={() => setPortfolioOpen((v) => !v)}
                  >
                    {item.label}
                  </button>

                  <div className="nav__dropdown-panel" role="menu" aria-label={item.label}>
                    {item.children.map((c) => (
                      <a
                        key={c.href}
                        href={c.href}
                        className="nav__dropdown-link"
                        onClick={closeMenu}
                      >
                        {c.label}
                      </a>
                    ))}
                  </div>
                </div>
              )
            }

            return (
              <a
                key={item.href}
                href={item.href}
                className="nav__link"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
