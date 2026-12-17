export function imageUrl(filename: string): string {
  return `/images/${encodeURIComponent(filename)}`;
}

/** Hero / enterprise showcase images */
export const HERO_IMAGES = [
  "IMG-20260622-WA0110.jpg",
  "IMG-20260622-WA0115.jpg",
  "IMG-20260622-WA0084.jpg",
  "IMG-20260622-WA0092.jpg",
  "IMG-20260622-WA0100.jpg",
] as const;

/** About / company visuals */
export const ABOUT_IMAGES = [
  "logo.jpg",
  "main flyer.jpg",
  "ae5c956e0e2b40d19e3e7b4d8b53f5ed.jpg",
  "8d1b038a65034e0ebe1f1049ca70d72c.jpg",
  "IMG-20260622-WA0122.jpg",
  "IMG-20260622-WA0108.jpg",
] as const;

export type ProjectCategory =
  | "Cuisine"
  | "Dressing"
  | "Meubles TV"
  | "Bureau"
  | "Réception"
  | "Commercial"
  | "Plafond"
  | "Portes"
  | "Déco murale";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  location: string;
}

const PROJECT_DATA: Omit<Project, "id">[] = [
  {
    title: "Meuble TV avec marbre et tasseaux noirs",
    category: "Meubles TV",
    image: "37a489e7e7b442b4a274f350f4d89302.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV avec panneau marbre et éclairage LED",
    category: "Meubles TV",
    image: "8d1b038a65034e0ebe1f1049ca70d72c.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV avec panneaux bois et rétroéclairage",
    category: "Meubles TV",
    image: "ae5c956e0e2b40d19e3e7b4d8b53f5ed.jpg",
    location: "Douala",
  },
  {
    title: "Mur TV marbre, lattes bleues et décor géométrique",
    category: "Meubles TV",
    image: "e6e78b3b36bc40048965a09c2da0e08f.jpg",
    location: "Douala",
  },
  {
    title: "Cuisine en bois clair avec plan de travail noir",
    category: "Cuisine",
    image: "IMG-20260622-WA0083.jpg",
    location: "Douala",
  },
  {
    title: "Cuisine en bois clair avec crédence carrelée",
    category: "Cuisine",
    image: "IMG-20260622-WA0084.jpg",
    location: "Douala",
  },
  {
    title: "Cuisine moderne L en bois clair",
    category: "Cuisine",
    image: "IMG-20260622-WA0085.jpg",
    location: "Douala",
  },
  {
    title: "Cuisine en bois clair avec plan carrelé",
    category: "Cuisine",
    image: "IMG-20260622-WA0086.jpg",
    location: "Douala",
  },
  {
    title: "Bureau en bois avec tiroirs sur caissons",
    category: "Bureau",
    image: "IMG-20260622-WA0087.jpg",
    location: "Douala",
  },
  {
    title: "Panneaux muraux décoratifs 3D",
    category: "Déco murale",
    image: "IMG-20260622-WA0088.jpg",
    location: "Douala",
  },
  {
    title: "Mur tasseaux noirs avec végétation rétroéclairée",
    category: "Déco murale",
    image: "IMG-20260622-WA0089.jpg",
    location: "Douala",
  },
  {
    title: "Panneaux muraux 3D blancs avec spots",
    category: "Déco murale",
    image: "IMG-20260622-WA0090.jpg",
    location: "Douala",
  },
  {
    title: "Comptoir de réception en L bois et lattes noires",
    category: "Réception",
    image: "IMG-20260622-WA0091.jpg",
    location: "Douala",
  },
  {
    title: "Comptoir de réception moderne avec éclairage LED",
    category: "Réception",
    image: "IMG-20260622-WA0092.jpg",
    location: "Douala",
  },
  {
    title: "Bureau de direction avec panneau mural en bois",
    category: "Bureau",
    image: "IMG-20260622-WA0093.jpg",
    location: "Douala",
  },
  {
    title: "Bureau direction avec grand meuble mural",
    category: "Bureau",
    image: "IMG-20260622-WA0094.jpg",
    location: "Douala",
  },
  {
    title: "Bureau de direction avec meuble de rangement",
    category: "Bureau",
    image: "IMG-20260622-WA0095.jpg",
    location: "Douala",
  },
  {
    title: "Cuisine bicolore bois avec plan granit noir",
    category: "Cuisine",
    image: "IMG-20260622-WA0096.jpg",
    location: "Douala",
  },
  {
    title: "Comptoir de réception en bois clair",
    category: "Réception",
    image: "IMG-20260622-WA0097.jpg",
    location: "Douala",
  },
  {
    title: "Porte intérieure isoplane bois clair",
    category: "Portes",
    image: "IMG-20260622-WA0098.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV avec lattes et bibliothèque intégrée",
    category: "Meubles TV",
    image: "IMG-20260622-WA0099.jpg",
    location: "Douala",
  },
  {
    title: "Plafond décoratif avec dalles 3D blanches",
    category: "Plafond",
    image: "IMG-20260622-WA0100.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV marbre avec tasseaux et spots muraux",
    category: "Meubles TV",
    image: "IMG-20260622-WA0101.jpg",
    location: "Douala",
  },
  {
    title: "Porte intérieure isoplane bois clair",
    category: "Portes",
    image: "IMG-20260622-WA0102.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV avec rétroéclairage et étagères intégrées",
    category: "Meubles TV",
    image: "IMG-20260622-WA0103.jpg",
    location: "Douala",
  },
  {
    title: "Cuisine en bois avec plan de travail noir",
    category: "Cuisine",
    image: "IMG-20260622-WA0104.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV marbre avec lattes et étagères éclairées",
    category: "Meubles TV",
    image: "IMG-20260622-WA0105.jpg",
    location: "Douala",
  },
  {
    title: "Porte intérieure moderne bois clair",
    category: "Portes",
    image: "IMG-20260622-WA0106.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV marbre rétroéclairé avec bibliothèque",
    category: "Meubles TV",
    image: "IMG-20260622-WA0107.jpg",
    location: "Douala",
  },
  {
    title: "Armoire dressing intégrée bois sur toute hauteur",
    category: "Dressing",
    image: "IMG-20260622-WA0108.jpg",
    location: "Douala",
  },
  {
    title: "Mur TV tasseaux bois et effet marbre",
    category: "Meubles TV",
    image: "IMG-20260622-WA0109.jpg",
    location: "Douala",
  },
  {
    title: "Salon de coiffure avec tasseaux bois",
    category: "Commercial",
    image: "IMG-20260622-WA0110.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV panneau marbre et lattes grises",
    category: "Meubles TV",
    image: "IMG-20260622-WA0111.jpg",
    location: "Douala",
  },
  {
    title: "Dressing blanc avec rideau",
    category: "Dressing",
    image: "IMG-20260622-WA0112.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV marbre avec vitrine et plafond suspendu",
    category: "Meubles TV",
    image: "IMG-20260622-WA0113.jpg",
    location: "Douala",
  },
  {
    title: "Panneau mural 3D avec éclairage LED bleu",
    category: "Déco murale",
    image: "IMG-20260622-WA0114.jpg",
    location: "Douala",
  },
  {
    title: "Mur TV marbre avec éclairage intégré et lustres",
    category: "Meubles TV",
    image: "IMG-20260622-WA0115.jpg",
    location: "Douala",
  },
  {
    title: "Armoire dressing en bois ouverte",
    category: "Dressing",
    image: "IMG-20260622-WA0116.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV panneau blanc et tasseaux foncés",
    category: "Meubles TV",
    image: "IMG-20260622-WA0117.jpg",
    location: "Douala",
  },
  {
    title: "Cuisine minimaliste avec comptoir effet marbre",
    category: "Cuisine",
    image: "IMG-20260622-WA0118.jpg",
    location: "Douala",
  },
  {
    title: "Meuble TV effet marbre avec étagères éclairées",
    category: "Meubles TV",
    image: "IMG-20260622-WA0119.jpg",
    location: "Douala",
  },
  {
    title: "Bureau en L gris et bois",
    category: "Bureau",
    image: "IMG-20260622-WA0120.jpg",
    location: "Douala",
  },
  {
    title: "Mur TV décoratif marbre et lattes bleues",
    category: "Meubles TV",
    image: "IMG-20260622-WA0121.jpg",
    location: "Douala",
  },
  {
    title: "Comptoir de réception design avec LED",
    category: "Réception",
    image: "IMG-20260622-WA0122.jpg",
    location: "Douala",
  },
  {
    title: "Salon de coiffure moderne avec miroirs ronds",
    category: "Commercial",
    image: "IMG-20260622-WA0123.jpg",
    location: "Douala",
  },
  {
    title: "Mur végétal artificiel et tasseaux rétroéclairés",
    category: "Déco murale",
    image: "IMG-20260622-WA0124.jpg",
    location: "Douala",
  },
  {
    title: "Aménagement salon de coiffure avec miroirs ovales",
    category: "Commercial",
    image: "IMG-20260622-WA0125.jpg",
    location: "Douala",
  },
  {
    title: "Bureau moderne en bois avec chaise ergonomique",
    category: "Bureau",
    image: "IMG-20260622-WA0126.jpg",
    location: "Douala",
  },
  {
    title: "Bureau direction avec bibliothèque intégrée",
    category: "Bureau",
    image: "IMG-20260622-WA0127.jpg",
    location: "Douala",
  },
  {
    title: "Cuisine bois sombre avec plan quartz beige",
    category: "Cuisine",
    image: "IMG-20260622-WA0128.jpg",
    location: "Douala",
  },
  {
    title: "Bureau direction et armoires de rangement",
    category: "Bureau",
    image: "IMG-20260622-WA0129.jpg",
    location: "Douala",
  },
  {
    title: "Panneaux mousse végétale rétroéclairés",
    category: "Déco murale",
    image: "IMG-20260622-WA0130.jpg",
    location: "Douala",
  },
];

export const PROJECTS: Project[] = PROJECT_DATA.map((project, index) => ({
  ...project,
  id: `project-${index + 1}`,
}));

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Cuisine",
  "Dressing",
  "Meubles TV",
  "Bureau",
  "Réception",
  "Commercial",
  "Plafond",
  "Portes",
  "Déco murale",
];

/** Curated mix for the home page — one strong example per category */
export const HOME_FEATURED_PROJECTS: Project[] = [
  PROJECTS.find((p) => p.image === "IMG-20260622-WA0084.jpg")!,
  PROJECTS.find((p) => p.image === "IMG-20260622-WA0116.jpg")!,
  PROJECTS.find((p) => p.image === "IMG-20260622-WA0115.jpg")!,
  PROJECTS.find((p) => p.image === "IMG-20260622-WA0087.jpg")!,
  PROJECTS.find((p) => p.image === "IMG-20260622-WA0092.jpg")!,
  PROJECTS.find((p) => p.image === "IMG-20260622-WA0110.jpg")!,
  PROJECTS.find((p) => p.image === "IMG-20260622-WA0100.jpg")!,
  PROJECTS.find((p) => p.image === "IMG-20260622-WA0098.jpg")!,
].filter(Boolean);

/** Best image per service — matched to actual photo content */
export const SERVICE_IMAGES: Record<string, string> = {
  "meubles-tv": "IMG-20260622-WA0115.jpg",
  cuisines: "IMG-20260622-WA0084.jpg",
  dressing: "IMG-20260622-WA0116.jpg",
  bureaux: "IMG-20260622-WA0087.jpg",
  receptions: "IMG-20260622-WA0092.jpg",
  portes: "IMG-20260622-WA0098.jpg",
  plafonds: "IMG-20260622-WA0100.jpg",
};

/** Hero slideshow — strongest photos, with captions from the project list */
export const HERO_SLIDES: Project[] = [
  "IMG-20260622-WA0115.jpg",
  "IMG-20260622-WA0110.jpg",
  "IMG-20260622-WA0084.jpg",
  "IMG-20260622-WA0092.jpg",
  "IMG-20260622-WA0107.jpg",
]
  .map((image) => PROJECTS.find((p) => p.image === image))
  .filter((p): p is Project => Boolean(p));

export function projectCount(category: ProjectCategory): number {
  return PROJECTS.filter((p) => p.category === category).length;
}
