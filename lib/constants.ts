export const SITE = {
  name: "Inov Concept",
  legalName: "INOV-CONCEPT",
  tagline: "Déco & Ameublement",
  slogan: "L'exception, au cœur de votre intérieur.",
  heroHeadline: "Des intérieurs d'exception, pensés pour vous.",
  description:
    "Inov Concept — conception, décoration et ameublement sur mesure à Douala, Yaoundé et Bafoussam. Cuisines, dressings, meubles TV, bureaux et réceptions haut de gamme.",
  url: "https://www.inovconcept.com",
  locale: "fr_CM",
  location: "Douala · Yaoundé · Bafoussam, Cameroun",
} as const;

export const CITIES = ["Douala", "Yaoundé", "Bafoussam"] as const;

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
    category: "Meubles TV",
    description:
      "Unités murales sur mesure avec éclairage LED intégré pour un salon élégant et fonctionnel.",
    features: ["Panneaux effet marbre", "Tasseaux & lattes", "Rétroéclairage LED"],
    image: "IMG-20260622-WA0115.jpg",
  },
  {
    id: "cuisines",
    title: "Cuisines Américaines",
    category: "Cuisine",
    description:
      "Cuisines modernes aux finitions premium, optimisées pour le confort et la circulation.",
    features: ["Plans de travail granit", "Îlots & bars", "Rangements optimisés"],
    image: "IMG-20260622-WA0084.jpg",
  },
  {
    id: "dressing",
    title: "Dressing",
    category: "Dressing",
    description:
      "Dressings sur mesure avec rangements intelligents pour maximiser chaque centimètre.",
    features: ["Toute hauteur", "Penderies & tiroirs", "Portes ou ouvert"],
    image: "IMG-20260622-WA0116.jpg",
  },
  {
    id: "bureaux",
    title: "Meubles Bureaux",
    category: "Bureau",
    description:
      "Mobilier de bureau professionnel alliant esthétique contemporaine et ergonomie.",
    features: ["Bureaux de direction", "Postes en L", "Meubles de rangement"],
    image: "IMG-20260622-WA0087.jpg",
  },
  {
    id: "receptions",
    title: "Meubles Réceptions",
    category: "Réception",
    description:
      "Comptoirs et espaces d'accueil conçus pour marquer les visiteurs dès l'entrée.",
    features: ["Comptoirs en L", "Éclairage LED", "Image de marque"],
    image: "IMG-20260622-WA0092.jpg",
  },
  {
    id: "portes",
    title: "Portes Isoplanes",
    category: "Portes",
    description:
      "Portes intérieures épurées pour une continuité visuelle raffinée dans tout l'espace.",
    features: ["Finitions bois", "Pose comprise", "Lignes épurées"],
    image: "IMG-20260622-WA0098.jpg",
  },
  {
    id: "plafonds",
    title: "Plafonds Lambris PVC",
    category: "Plafond",
    description:
      "Plafonds design en lambris PVC pour un rendu moderne, durable et facile d'entretien.",
    features: ["Faux plafonds", "Spots & LED", "Entretien facile"],
    image: "IMG-20260622-WA0100.jpg",
  },
] as const;

export type Service = (typeof SERVICES)[number];

export const PROCESS = [
  {
    title: "Échange & devis",
    text: "Vous nous décrivez votre projet sur WhatsApp ou par téléphone. Nous vous envoyons un devis gratuit.",
  },
  {
    title: "Conception",
    text: "Prise de mesures, choix des matériaux, couleurs et finitions. Le design est validé avec vous.",
  },
  {
    title: "Fabrication",
    text: "Nos artisans fabriquent chaque meuble sur mesure, avec des matériaux sélectionnés.",
  },
  {
    title: "Pose & finitions",
    text: "Installation sur site, éclairage et derniers réglages. Vous profitez de votre nouvel espace.",
  },
] as const;

export const VALUES = [
  {
    title: "Excellence",
    text: "Des finitions impeccables et des matériaux sélectionnés avec soin.",
  },
  {
    title: "Sur mesure",
    text: "Chaque projet est unique, conçu selon vos besoins et votre budget.",
  },
  {
    title: "Confiance",
    text: "Un accompagnement transparent, de la première consultation à la livraison.",
  },
] as const;
