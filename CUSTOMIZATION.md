# GUIDE DE PERSONNALISATION COMMERCIALE — KAINOVA CATALOGUE
## Modèle KWD-001 — Adaptable pour tout fournisseur en moins d'une heure

Ce guide détaille pas à pas comment transformer cette démonstration (**KALYA ÉQUIPEMENTS**) en un catalogue numérique sur-mesure pour un prospect ou un nouveau client de l'offre **KAINOVA Catalogue (à partir de 70 000 FCFA)**.

---

## 1. Architecture des fichiers clés à modifier

Toutes les données du catalogue sont centralisées et séparées du code graphique :

| Fichier à modifier | Rôle & Contenu |
| :--- | :--- |
| `src/config/site.ts` | Identité d'entreprise, coordonnées, ville, numéro WhatsApp |
| `src/data/categories.ts` | Définition des 5 domaines d'équipements, icônes et descriptions |
| `src/data/products.ts` | Liste des 20 références produits, fiches, caractéristiques, photos |
| `src/app/globals.css` | Couleurs directrices et charte visuelle |
| `src/components/ui/Logo.tsx` | Monogramme et libellé du logo |

---

## 2. Configurer l'entreprise et WhatsApp (`src/config/site.ts`)

Ouvrez `src/config/site.ts` et modifiez les variables :

```typescript
export const siteConfig = {
  name: "NOUVEAU NOM D'ENTREPRISE",
  shortName: "NOM COURT",
  tagline: "Votre signature commerciale ou slogan",
  description: "Description de l'activité du fournisseur...",
  location: "Ville, Pays (ex: Bobo-Dioulasso, Burkina Faso)",
  country: "Burkina Faso",
  city: "Bobo-Dioulasso",
  fictionalNotice: "", // Laisser vide ou retirer la mention démo pour un vrai client
  
  whatsapp: {
    // ⚠️ NUMÉRO OFFICIEL : Renseignez le numéro avec l'indicatif sans espaces ni symboles
    // Exemple : "22670123456"
    // Si laissé vide (""), le site passe automatiquement en mode simulation de démo
    phoneNumber: "226XXXXXXXX", 
    displayNumber: "+226 XX XX XX XX",
    defaultMessage: "Bonjour, je souhaite obtenir des renseignements sur vos équipements.",
    productInquiryTemplate: (name: string, ref: string) =>
      `Bonjour, je souhaite obtenir des renseignements concernant le produit suivant : ${name} — Réf. ${ref}. Pourriez-vous me communiquer son prix et ses conditions de disponibilité ?`,
  },
};
```

---

## 3. Personnaliser les 5 catégories (`src/data/categories.ts`)

Pour adapter le catalogue à un autre secteur (par exemple : quincaillerie générale, fournitures de bureau, froid & climatisation, BTP...) :

1. Modifiez les identifiants et libellés dans `categories` :
```typescript
{
  id: "climatisation",
  slug: "climatisation-froid",
  name: "Climatisation & Froid",
  shortDescription: "Splits inverter, chambres froides, compresseurs frigorifiques.",
  iconName: "Wind", // Icône Lucide correspondante
  accentColor: "#0284C7",
  badgeText: "4 équipements",
}
```

---

## 4. Personnaliser les 20 produits (`src/data/products.ts`)

Chaque produit est un objet TypeScript typé :

```typescript
{
  id: "prod-01",
  slug: "nom-du-produit-en-minuscules-avec-tirets",
  name: "Nom clair de l'équipement",
  reference: "VOTRE-REF-001",
  categoryId: "id_categorie_correspondante",
  categoryName: "Nom de la catégorie",
  shortDescription: "Résumé en 1 à 2 phrases pour la carte catalogue.",
  fullDescription: "Description détaillée expliquant la valeur pour le professionnel.",
  priceStatus: "Prix sur demande", // Ou tarif affiché : "85 000 FCFA"
  isFeatured: true, // true pour afficher sur la page d'accueil (6 max recommandés)
  image: "URL de l'image (Unsplash ou /images/mon-produit.webp)",
  imageAlt: "Texte descriptif de la photographie",
  features: [
    "Avantage ou point fort 1",
    "Avantage ou point fort 2",
    "Avantage ou point fort 3"
  ],
  specs: [
    { label: "Puissance", value: "2.5 kW" },
    { label: "Tension", value: "230V / 50Hz" },
    { label: "Garantie", value: "1 an constructeur" }
  ],
  application: "Usage recommandé pour ateliers, chantiers ou commerces."
}
```

---

## 5. Personnaliser la palette de couleurs (`src/app/globals.css`)

Pour adapter les couleurs à l'identité visuelle du client :

```css
@theme {
  --color-night: #102238;        /* Couleur primaire sombre */
  --color-navy: #172F49;         /* Couleur secondaire */
  --color-copper: #E87837;       /* Accent / Boutons d'action */
  --color-offwhite: #F7F8F6;     /* Fond doux */
  --color-purewhite: #FFFFFF;    /* Blanc pur des cartes */
  --color-textmuted: #526172;    /* Gris de lecture */
  --color-bordergray: #E2E7EA;   /* Gris des bordures */
}
```

---

## 6. Vérification avant livraison au client

1. Lancer la compilation : `npm run build`
2. Démarrer en local : `npm run start`
3. Vérifier sur smartphone ou simulateur mobile l'ergonomie des filtres et du bouton WhatsApp.
4. Tester le clic WhatsApp pour confirmer que l'application s'ouvre bien vers le vrai numéro du client avec le message prérempli.
