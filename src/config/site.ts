export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  location: string;
  country: string;
  city: string;
  fictionalNotice: string;
  kainovaOfferNotice: string;
  kainovaCredit: string;
  whatsapp: {
    phoneNumber: string; // Laisser vide ("") pour activer automatiquement le mode simulation de démonstration
    displayNumber: string;
    defaultMessage: string;
    productInquiryTemplate: (name: string, ref: string) => string;
  };
  navigation: Array<{ name: string; href: string }>;
  statsHighlight: Array<{ label: string; value: string }>;
}

export const siteConfig: SiteConfig = {
  name: "KALYA ÉQUIPEMENTS",
  shortName: "KALYA",
  tagline: "L'équipement de vos ambitions.",
  description:
    "Distribution de matériels et d'équipements destinés aux professionnels, entreprises, techniciens et installateurs au Burkina Faso.",
  location: "Ouagadougou, Burkina Faso",
  country: "Burkina Faso",
  city: "Ouagadougou",
  fictionalNotice: "Entreprise fictive — Démonstration KAINOVA WEB",
  kainovaOfferNotice: "Offre KAINOVA Catalogue — à partir de 70 000 FCFA",
  kainovaCredit: "Conçu avec KAINOVA WEB",
  whatsapp: {
    phoneNumber: "22674313552",
    displayNumber: "+226 74 31 35 52",
    defaultMessage:
      "Bonjour KALYA ÉQUIPEMENTS, je souhaite obtenir des renseignements concernant vos équipements professionnels.",
    productInquiryTemplate: (name: string, ref: string) =>
      `Bonjour, je souhaite obtenir des renseignements concernant le produit suivant : ${name} — Réf. ${ref}. Pourriez-vous me communiquer son prix et ses conditions de disponibilité ?`,
  },
  navigation: [
    { name: "Accueil", href: "/" },
    { name: "Catalogue", href: "/catalogue" },
  ],
  statsHighlight: [
    { label: "Catégories ciblées", value: "5 domaines" },
    { label: "Équipements au catalogue", value: "20 références" },
    { label: "Devis & Disponibilité", value: "Sur demande" },
    { label: "Assistance directe", value: "Via WhatsApp" },
  ],
};

