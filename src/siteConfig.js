/** Site-wide strings, navigation items, and public image paths. */
export const siteConfig = {
  brandName: "SHWETATTIRE",
  contactEmail: "hello@shwetattire.com",
  instagramUrl: "https://www.instagram.com/shwetattire",

  /** Replace with your embed URL from Google Maps → Share → Embed map. */
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.4680202942536!2d72.82777517526502!3d19.218424182015582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b70047f0cbcb%3A0x2401af239b2fc06f!2sSHWETATTIRE!5e0!3m2!1sen!2sin!4v1774377838412!5m2!1sen!2sin",

  /**
   * Collection images are currently used as placeholders across all new sections.
   * When you upload your Instagram post images into `public/`, update these paths.
   */
  collectionImages: [
    "/collection/1.jpeg",
    "/collection/2.jpeg",
    "/collection/3.jpeg",
    "/collection/4.jpeg",
    "/collection/5.jpeg",
  ],

  nav: [
    { href: "#top", label: "HOME" },
    { href: "#about", label: "ABOUT" },
    {
      label: "PORTFOLIO",
      children: [
        { href: "#portfolio-illustrations", label: "Illustrations" },
        { href: "#portfolio-weddings", label: "Weddings" },
        { href: "#portfolio-brand-identity", label: "Brand Identity" },
        { href: "#portfolio-interior-design", label: "Interior Design" },
        { href: "#portfolio-research", label: "Research" },
        { href: "#portfolio-archived", label: "Archived" },
      ],
    },
    { href: "#wedding-stationery", label: "WEDDING STATIONERY" },
    { href: "#customized-illustrations", label: "CUSTOMIZED ILLUSTRATIONS" },
    { href: "#studio", label: "STUDIO" },
    { href: "#contact", label: "CONTACT" },
  ],

  footerExploreLinks: [
    { href: "#top", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#portfolio-illustrations", label: "Illustrations" },
    { href: "#portfolio-weddings", label: "Weddings" },
    { href: "#portfolio-brand-identity", label: "Brand Identity" },
    { href: "#portfolio-interior-design", label: "Interior Design" },
    { href: "#portfolio-research", label: "Research" },
    { href: "#portfolio-archived", label: "Archived" },
    { href: "#wedding-stationery", label: "Wedding Stationery" },
    { href: "#customized-illustrations", label: "Customized Illustrations" },
    { href: "#studio", label: "Studio" },
    { href: "#contact", label: "Contact" },
  ],

  portfolioSections: [
    {
      id: "portfolio-illustrations",
      alternate: false,
      title: "Illustrations",
      paragraphs: [
        "From idea to final silhouette: concept sketches, style studies, and the little details that make each outfit feel personal.",
        "Browse our latest design notes and finished looks below, then message us to create something made just for you.",
      ],
      images: ["/collection/1.jpeg", "/collection/2.jpeg", "/collection/3.jpeg"],
      cta: { label: "View on Instagram", href: "INSTAGRAM" },
    },
    {
      id: "portfolio-weddings",
      alternate: true,
      title: "Weddings",
      paragraphs: [
        "Bridal and wedding guest outfits tailored with comfort, tradition, and timeless elegance.",
        "We design for movement, photos, and the moments you will remember forever.",
      ],
      images: ["/collection/2.jpeg", "/collection/4.jpeg", "/collection/5.jpeg"],
      cta: { label: "Get in touch", href: "CONTACT" },
    },
    {
      id: "portfolio-brand-identity",
      alternate: false,
      title: "Brand Identity",
      paragraphs: [
        "A consistent signature across labels, motifs, and finishing touches—so every piece feels unmistakably SHWETATTIRE.",
        "From fabric story to styling guide, we craft the look and the feeling behind it.",
      ],
      images: ["/collection/1.jpeg", "/collection/3.jpeg", "/collection/5.jpeg"],
      cta: { label: "Explore designs", href: "INSTAGRAM" },
    },
    {
      id: "portfolio-interior-design",
      alternate: true,
      title: "Interior Design",
      paragraphs: [
        "Moodboards for fittings, presentation styling, and curated spaces that reflect your aesthetic.",
        "Because your outfit experience starts before the first stitch.",
      ],
      images: ["/collection/3.jpeg", "/collection/4.jpeg", "/collection/1.jpeg"],
      cta: { label: "Schedule a consult", href: "CONTACT" },
    },
    {
      id: "portfolio-research",
      alternate: false,
      title: "Research",
      paragraphs: [
        "Fabric research, reference libraries, and technique notes that help us deliver better fits and richer textures.",
        "We refine every detail so you can confidently wear your story.",
      ],
      images: ["/collection/5.jpeg", "/collection/2.jpeg", "/collection/4.jpeg"],
      cta: { label: "Ask about materials", href: "CONTACT" },
    },
    {
      id: "portfolio-archived",
      alternate: true,
      title: "Archived",
      paragraphs: [
        "A curated selection of past looks and design experiments—timeless pieces worth revisiting.",
        "If you love an archived design, tell us what you want and we will recreate it your way.",
      ],
      images: ["/collection/1.jpeg", "/collection/2.jpeg", "/collection/5.jpeg"],
      cta: { label: "Request a rework", href: "CONTACT" },
    },
  ],

  serviceSections: [
    {
      id: "wedding-stationery",
      alternate: false,
      title: "Wedding Stationery",
      paragraphs: [
        "Simple, elegant stationery that matches your outfits—fit for your invites, cards, and celebration details.",
        "Share your theme and we will help you shape a coordinated look.",
      ],
      images: ["/collection/4.jpeg", "/collection/5.jpeg", "/collection/2.jpeg"],
      cta: { label: "Email us", href: "CONTACT" },
    },
    {
      id: "customized-illustrations",
      alternate: true,
      title: "Customized Illustrations",
      paragraphs: [
        "Need a visual idea before we stitch? We create custom design sketches to help you choose the right silhouette, details, and finish.",
        "Perfect for fabric planning, matching sets, and gifting.",
      ],
      images: ["/collection/1.jpeg", "/collection/3.jpeg", "/collection/4.jpeg"],
      cta: { label: "DM on Instagram", href: "INSTAGRAM" },
    },
    {
      id: "studio",
      alternate: false,
      title: "Studio",
      paragraphs: [
        "Our studio process is all about clarity: ideas, measurement, fitting, and finishing—so you get a piece that feels effortless.",
        "Send us your inspiration and we will guide you from sketch to final drape.",
      ],
      images: ["/collection/2.jpeg", "/collection/4.jpeg", "/collection/3.jpeg"],
      cta: { label: "Contact", href: "CONTACT" },
    },
  ],
}