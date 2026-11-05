import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { products, getProductBySlug, getProductsByCategory } from "@/data/products";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { ProductCard } from "@/components/products/ProductCard";
import { siteConfig } from "@/config/site";
import {
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  HelpCircle,
  Tag,
  Clock,
  Layers,
} from "lucide-react";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Pré-rendu statique de toutes les 20 fiches
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// Métadonnées dynamiques
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produit non trouvé",
    };
  }

  return {
    title: `${product.name} (Réf. ${product.reference})`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Produits similaires de la même catégorie
  const relatedProducts = getProductsByCategory(product.categoryId)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Fil d'Ariane */}
        <nav
          aria-label="Fil d'Ariane"
          className="flex items-center flex-wrap gap-2 text-xs sm:text-sm text-[#526172]"
        >
          <Link href="/" className="hover:text-[#102238] transition-colors">
            Accueil
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/catalogue" className="hover:text-[#102238] transition-colors">
            Catalogue
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link
            href={`/catalogue?categorie=${product.categoryId}`}
            className="hover:text-[#102238] transition-colors"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-[#102238] truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </nav>

        {/* Bouton retour vers le catalogue */}
        <div>
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#526172] hover:text-[#102238] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l&apos;ensemble du catalogue</span>
          </Link>
        </div>

        {/* Fiche Produit Principale */}
        <div className="bg-white rounded-3xl border border-[#E2E7EA] overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10">
            {/* Colonne Gauche : Image du produit */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-[#102238]/90 text-white backdrop-blur-xs">
                    {product.categoryName}
                  </span>
                </div>
              </div>

              {/* Mention informative sur la disponibilité */}
              <div className="p-3.5 rounded-xl bg-[#F7F8F6] border border-[#E2E7EA] flex items-center justify-between text-xs text-[#526172]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#E87837]" />
                  <span>Délai de réponse WhatsApp : quelques minutes</span>
                </div>
                <span className="font-semibold text-[#102238]">Ouagadougou</span>
              </div>
            </div>

            {/* Colonne Droite : Données et Commande WhatsApp */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Référence et Catégorie */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-slate-100 text-[#102238] border border-slate-200">
                    Réf. {product.reference}
                  </span>
                  <span className="text-xs font-semibold text-[#526172]">
                    Domaine : {product.categoryName}
                  </span>
                </div>

                {/* Nom du produit */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102238] tracking-tight leading-tight">
                  {product.name}
                </h1>

                {/* Statut tarifaire */}
                <div className="flex items-baseline gap-3 pt-1">
                  <span className="text-xl sm:text-2xl font-black text-[#E87837]">
                    {product.priceStatus}
                  </span>
                  <span className="text-xs text-[#526172]">
                    (Tarif et disponibilité communiqués sur demande)
                  </span>
                </div>

                {/* Description complète */}
                <p className="text-sm sm:text-base text-[#526172] leading-relaxed pt-2">
                  {product.fullDescription}
                </p>

                {/* Points forts */}
                <div className="pt-2 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#102238]">
                    Points forts de l&apos;équipement
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#526172]">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bloc de conversion WhatsApp avec message prérempli */}
              <div className="pt-6 border-t border-[#E2E7EA] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#102238]">Demande directe sans intermédiaire</span>
                  <span className="text-slate-400 font-mono text-[11px]">Message prêt à l&apos;envoi</span>
                </div>

                <WhatsAppButton
                  productName={product.name}
                  productReference={product.reference}
                  label="Demander le prix et la disponibilité sur WhatsApp"
                  variant="primary"
                  className="w-full justify-center py-3.5 text-sm sm:text-base shadow-md"
                />

                <p className="text-[11px] text-center text-[#526172]">
                  Un message contenant la référence <strong>{product.reference}</strong> sera
                  automatiquement rédigé pour vous.
                </p>
              </div>
            </div>
          </div>

          {/* Spécifications techniques et domaine d'application */}
          <div className="border-t border-[#E2E7EA] p-6 sm:p-10 bg-[#F7F8F6]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Spécifications */}
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#E87837]" />
                  <h3 className="text-sm uppercase font-bold tracking-wider text-[#102238]">
                    Spécifications techniques indicatives
                  </h3>
                </div>

                <div className="bg-white rounded-xl border border-[#E2E7EA] overflow-hidden divide-y divide-slate-100 text-xs sm:text-sm">
                  {product.specs.map((spec, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 p-3 sm:px-4">
                      <span className="font-semibold text-[#526172]">{spec.label}</span>
                      <span className="text-[#102238] font-medium mt-0.5 sm:mt-0">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Domaines d'application */}
              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#102238]" />
                  <h3 className="text-sm uppercase font-bold tracking-wider text-[#102238]">
                    Domaines d&apos;application
                  </h3>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#E2E7EA] text-xs sm:text-sm text-[#526172] leading-relaxed">
                  {product.application}
                </div>

                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 leading-relaxed">
                  <span className="font-semibold block text-amber-900 mb-1">
                    Information commerciale :
                  </span>
                  Pour cette démonstration KALYA ÉQUIPEMENTS, les caractéristiques sont fournies à titre
                  illustratif afin de montrer la présentation de vos futurs produits.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Produits complémentaires de la même catégorie */}
        {relatedProducts.length > 0 && (
          <div className="pt-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-bold text-[#102238]">
                Autres équipements dans la catégorie {product.categoryName}
              </h2>
              <Link
                href={`/catalogue?categorie=${product.categoryId}`}
                className="text-xs sm:text-sm font-bold text-[#E87837] hover:underline"
              >
                Voir la catégorie
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
