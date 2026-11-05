import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesGrid } from "@/components/home/CategoriesGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { AboutSection } from "@/components/home/AboutSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      {/* Section 1 : Hero */}
      <HeroSection />

      {/* Section 2 : Catégories */}
      <CategoriesGrid />

      {/* Section 3 : Produits sélectionnés */}
      <FeaturedProducts />

      {/* Section 4 : Présentation de l'entreprise */}
      <AboutSection />

      {/* Section 5 : Fonctionnement en 3 étapes */}
      <HowItWorks />

      {/* Section 6 : Appel à l'action final */}
      <CtaSection />
    </>
  );
}
