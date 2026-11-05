"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductFilter } from "@/components/products/ProductFilter";
import { AlertCircle, RotateCcw, PackageSearch } from "lucide-react";

export function CatalogueView() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("categorie") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  // Synchronisation si le paramètre d'URL change
  useEffect(() => {
    const cat = searchParams.get("categorie");
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  // Filtrage combiné recherche texte + catégorie
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Filtre catégorie
      const matchesCategory =
        selectedCategory === "all" ||
        product.categoryId === selectedCategory ||
        categories.find((c) => c.slug === selectedCategory)?.id === product.categoryId;

      // Filtre recherche textuelle
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === "" ||
        product.name.toLowerCase().includes(q) ||
        product.reference.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.categoryName.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <div className="space-y-8">
      {/* Composant de filtre et recherche */}
      <ProductFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        totalCount={products.length}
        filteredCount={filteredProducts.length}
        onReset={handleReset}
      />

      {/* Grille de résultats ou État vide */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#E2E7EA] p-10 sm:p-14 text-center max-w-lg mx-auto shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto text-[#E87837] mb-4">
            <PackageSearch className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#102238]">Aucun équipement trouvé</h3>
          <p className="text-sm text-[#526172] mt-2 leading-relaxed">
            Aucun matériel ne correspond à vos critères de recherche actuels. Modifiez vos filtres ou
            réinitialisez-les pour consulter l&apos;ensemble du catalogue.
          </p>
          <button
            onClick={handleReset}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#102238] hover:bg-[#172F49] text-white shadow-xs transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Réinitialiser les filtres</span>
          </button>
        </div>
      )}
    </div>
  );
}
