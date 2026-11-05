export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  iconName: string;
  accentColor: string;
  badgeText: string;
}

export const categories: Category[] = [
  {
    id: "solaire",
    slug: "energie-solaire",
    name: "Énergie solaire",
    shortDescription: "Panneaux photovoltaïques, onduleurs hybrides, batteries lithium et régulateurs MPPT.",
    iconName: "SunMedium",
    accentColor: "#E87837",
    badgeText: "4 équipements",
  },
  {
    id: "electrique",
    slug: "materiel-electrique",
    name: "Matériel électrique",
    shortDescription: "Disjoncteurs modulaires, coffrets étanches, câbles industriels et stabilisateurs.",
    iconName: "Zap",
    accentColor: "#172F49",
    badgeText: "4 équipements",
  },
  {
    id: "hydraulique",
    slug: "pompage-hydraulique",
    name: "Pompage et hydraulique",
    shortDescription: "Pompes immergées de forage, pompes de surface, contrôleurs et réservoirs sous pression.",
    iconName: "Droplets",
    accentColor: "#0284C7",
    badgeText: "4 équipements",
  },
  {
    id: "industrie",
    slug: "outillage-industrie",
    name: "Outillage et industrie",
    shortDescription: "Perceuses professionnelles, postes à souder inverter, compresseurs et groupes électrogènes.",
    iconName: "Wrench",
    accentColor: "#475569",
    badgeText: "4 équipements",
  },
  {
    id: "informatique",
    slug: "informatique-reseaux",
    name: "Informatique et réseaux",
    shortDescription: "Postes de travail bureautique, onduleurs UPS, switchs manageables et routeurs professionnels.",
    iconName: "Network",
    accentColor: "#0D9488",
    badgeText: "4 équipements",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug || c.id === slug);
}
