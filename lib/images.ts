export function imageUrl(filename: string): string {
  return `/images/${encodeURIComponent(filename)}`;
}

/** Hero / enterprise showcase images */
export const HERO_IMAGES = [
  "IMG-20260622-WA0110.jpg",
  "IMG-20260622-WA0094.jpg",
  "IMG-20260622-WA0120.jpg",
  "IMG-20260622-WA0124.jpg",
  "IMG-20260622-WA0100.jpg",
] as const;

/** About / company visuals */
export const ABOUT_IMAGES = [
  "logo.jpg",
  "main flyer.jpg",
  "ae5c956e0e2b40d19e3e7b4d8b53f5ed.jpg",
  "e6e78b3b36bc40048965a09c2da0e08f.jpg",
  "IMG-20260622-WA0122.jpg",
  "8d1b038a65034e0ebe1f1049ca70d72c.jpg",
] as const;

export type ProjectCategory =
  | "Cuisine"
  | "Dressing"
  | "Salon"
  | "Bureau"
  | "Commercial"
  | "Plafond"
  | "Réception";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  location: string;
}

const PROJECT_DATA: Omit<Project, "id">[] = [
  { title: "Salon de coiffure moderne", category: "Commercial", image: "IMG-20260622-WA0110.jpg", location: "Douala" },
  { title: "Cuisine américaine lumineuse", category: "Cuisine", image: "IMG-20260622-WA0094.jpg", location: "Douala" },
  { title: "Unité TV avec éclairage LED", category: "Salon", image: "IMG-20260622-WA0100.jpg", location: "Douala" },
  { title: "Dressing sur mesure", category: "Dressing", image: "IMG-20260622-WA0091.jpg", location: "Douala" },
  { title: "Bureau exécutif", category: "Bureau", image: "IMG-20260622-WA0087.jpg", location: "Douala" },
  { title: "Plafond lambrille design", category: "Plafond", image: "37a489e7e7b442b4a274f350f4d89302.jpg", location: "Douala" },
  { title: "Réception d'entreprise", category: "Réception", image: "IMG-20260622-WA0115.jpg", location: "Douala" },
  { title: "Cuisine contemporaine", category: "Cuisine", image: "IMG-20260622-WA0083.jpg", location: "Douala" },
  { title: "Aménagement salon", category: "Salon", image: "IMG-20260622-WA0084.jpg", location: "Douala" },
  { title: "Dressing walk-in", category: "Dressing", image: "IMG-20260622-WA0085.jpg", location: "Douala" },
  { title: "Espace bureau open space", category: "Bureau", image: "IMG-20260622-WA0086.jpg", location: "Douala" },
  { title: "Mobilier TV minimaliste", category: "Salon", image: "IMG-20260622-WA0088.jpg", location: "Douala" },
  { title: "Cuisine îlot central", category: "Cuisine", image: "IMG-20260622-WA0089.jpg", location: "Douala" },
  { title: "Rangement dressing premium", category: "Dressing", image: "IMG-20260622-WA0090.jpg", location: "Douala" },
  { title: "Plafond PVC élégant", category: "Plafond", image: "IMG-20260622-WA0092.jpg", location: "Douala" },
  { title: "Salon design", category: "Salon", image: "IMG-20260622-WA0093.jpg", location: "Douala" },
  { title: "Cuisine haut de gamme", category: "Cuisine", image: "IMG-20260622-WA0095.jpg", location: "Douala" },
  { title: "Bureau direction", category: "Bureau", image: "IMG-20260622-WA0096.jpg", location: "Douala" },
  { title: "Réception accueil client", category: "Réception", image: "IMG-20260622-WA0097.jpg", location: "Douala" },
  { title: "Dressing familial", category: "Dressing", image: "IMG-20260622-WA0098.jpg", location: "Douala" },
  { title: "Espace TV intégré", category: "Salon", image: "IMG-20260622-WA0099.jpg", location: "Douala" },
  { title: "Cuisine linéaire", category: "Cuisine", image: "IMG-20260622-WA0101.jpg", location: "Douala" },
  { title: "Aménagement commercial", category: "Commercial", image: "IMG-20260622-WA0102.jpg", location: "Douala" },
  { title: "Plafond design moderne", category: "Plafond", image: "IMG-20260622-WA0103.jpg", location: "Douala" },
  { title: "Salon contemporain", category: "Salon", image: "IMG-20260622-WA0104.jpg", location: "Douala" },
  { title: "Cuisine fonctionnelle", category: "Cuisine", image: "IMG-20260622-WA0105.jpg", location: "Douala" },
  { title: "Bureau professionnel", category: "Bureau", image: "IMG-20260622-WA0106.jpg", location: "Douala" },
  { title: "Dressing optimisé", category: "Dressing", image: "IMG-20260622-WA0107.jpg", location: "Douala" },
  { title: "Réception moderne", category: "Réception", image: "IMG-20260622-WA0108.jpg", location: "Douala" },
  { title: "Unité murale salon", category: "Salon", image: "IMG-20260622-WA0109.jpg", location: "Douala" },
  { title: "Espace co-working", category: "Commercial", image: "IMG-20260622-WA0111.jpg", location: "Douala" },
  { title: "Cuisine ouverte", category: "Cuisine", image: "IMG-20260622-WA0112.jpg", location: "Douala" },
  { title: "Plafond lambrille", category: "Plafond", image: "IMG-20260622-WA0113.jpg", location: "Douala" },
  { title: "Salon épuré", category: "Salon", image: "IMG-20260622-WA0114.jpg", location: "Douala" },
  { title: "Portes isoplanes", category: "Réception", image: "IMG-20260622-WA0116.jpg", location: "Douala" },
  { title: "Dressing sur mesure II", category: "Dressing", image: "IMG-20260622-WA0117.jpg", location: "Douala" },
  { title: "Bureau contemporain", category: "Bureau", image: "IMG-20260622-WA0118.jpg", location: "Douala" },
  { title: "Cuisine design", category: "Cuisine", image: "IMG-20260622-WA0119.jpg", location: "Douala" },
  { title: "Aménagement intérieur complet", category: "Commercial", image: "IMG-20260622-WA0120.jpg", location: "Douala" },
  { title: "Salon premium", category: "Salon", image: "IMG-20260622-WA0121.jpg", location: "Douala" },
  { title: "Plafond PVC premium", category: "Plafond", image: "IMG-20260622-WA0123.jpg", location: "Douala" },
  { title: "Projet résidentiel", category: "Salon", image: "IMG-20260622-WA0124.jpg", location: "Douala" },
  { title: "Cuisine sur mesure", category: "Cuisine", image: "IMG-20260622-WA0125.jpg", location: "Douala" },
  { title: "Espace réception", category: "Réception", image: "IMG-20260622-WA0126.jpg", location: "Douala" },
  { title: "Dressing premium", category: "Dressing", image: "IMG-20260622-WA0127.jpg", location: "Douala" },
  { title: "Bureau sur mesure", category: "Bureau", image: "IMG-20260622-WA0128.jpg", location: "Douala" },
  { title: "Salon aménagé", category: "Salon", image: "IMG-20260622-WA0129.jpg", location: "Douala" },
  { title: "Projet clé en main", category: "Commercial", image: "IMG-20260622-WA0130.jpg", location: "Douala" },
];

export const PROJECTS: Project[] = PROJECT_DATA.map((project, index) => ({
  ...project,
  id: `project-${index + 1}`,
}));

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Cuisine",
  "Dressing",
  "Salon",
  "Bureau",
  "Commercial",
  "Plafond",
  "Réception",
];
