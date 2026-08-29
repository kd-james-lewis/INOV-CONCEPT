export const SITE = {
  name: "Inov Concept",
  legalName: "INOV-CONCEPT",
  tagline: "Déco & Ameublement",
  slogan: "L'exception, au cœur de votre intérieur.",
  heroHeadline: "Des intérieurs d'exception, pensés pour vous.",
  description:
    "Inov Concept — conception, décoration et ameublement sur mesure à Douala. Cuisines, dressings, meubles TV, bureaux et réceptions haut de gamme.",
  url: "https://www.inovconcept.com",
  locale: "fr_CM",
  location: "Douala/Yaounde/baffousam, Cameroun",
} as const;

export const CONTACT = {
  phone: "+237 687 799 064",
  phoneRaw: "237687799064",
  email: "inovconcept1@gmail.com",
  whatsappMessage:
    "Bonjour Inov Concept, je souhaite obtenir un devis pour un projet d'aménagement intérieur.",
} as const;

export const SOCIAL = {
  facebook: "https://facebook.com/inovconcept1",
  instagram: "https://instagram.com/inovconcept1",
  tiktok: "https://tiktok.com/@inovconcept1",
  linkedin: "https://linkedin.com/company/inovconcept1",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    id: "meubles-tv",
    title: "Meubles TV",
    description:
      "Unités murales sur mesure avec éclairage LED intégré pour un salon élégant et fonctionnel.",
    image: "IMG-20260622-WA0115.jpg",
  },
  {
    id: "cuisines",
    title: "Cuisines Américaines",
    description:
      "Cuisines modernes aux finitions premium, optimisées pour le confort et la circulation.",
    image: "IMG-20260622-WA0084.jpg",
  },
  {
    id: "dressing",
    title: "Dressing",
    description:
      "Dressings sur mesure avec rangements intelligents pour maximiser chaque centimètre.",
    image: "IMG-20260622-WA0116.jpg",
  },
  {
    id: "bureaux",
    title: "Meubles Bureaux",
    description:
      "Mobilier de bureau professionnel alliant esthétique contemporaine et ergonomie.",
    image: "IMG-20260622-WA0087.jpg",
  },
  {
    id: "receptions",
    title: "Meubles Réceptions",
    description:
      "Comptoirs et espaces d'accueil conçus pour marquer les visiteurs dès l'entrée.",
    image: "IMG-20260622-WA0092.jpg",
  },
  {
    id: "portes",
    title: "Portes Isoplanes",
    description:
      "Portes intérieures épurées pour une continuité visuelle raffinée dans tout l'espace.",
    image: "IMG-20260622-WA0098.jpg",
  },
  {
    id: "plafonds",
    title: "Plafonds Lambrille PVC",
    description:
      "Plafonds design en lambris PVC pour un rendu moderne, durable et facile d'entretien.",
    image: "IMG-20260622-WA0100.jpg",
  },
] as const;
