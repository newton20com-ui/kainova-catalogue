"use client";

import React from "react";
import { categories } from "@/data/categories";
import { Search, X, RotateCcw, Filter } from "lucide-react";

interface ProductFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
  totalCount: number;
  filteredCount: number;
  onReset: () => void;
}

export function ProductFilter({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  totalCount,
  filteredCount,
  onReset,
}: ProductFilterProps) {
  const isFiltered = searchQuery.trim() !== "" || selectedCategory !== "all";

  return (
    <div className="bg-white rounded-2xl border border-[#E2E7EA] p-4 sm:p-5 shadow-xs space-y-4">
      {/* Barre de recherche instantanée */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Rechercher par équipement ou référence (ex: KAL-SOL, Onduleur, Pompe...)"
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#E2E7EA] bg-[#F7F8F6] text-sm text-[#102238] placeholder-slate-400 focus:outline-none focus:border-[#E87837] focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              aria-label="Effacer la recherche"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Compteur et bouton réinitialiser */}
        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs sm:text-sm">
          <div className="text-[#526172]">
            <span className="font-bold text-[#102238]">{filteredCount}</span> sur {totalCount} référence{totalCount > 1 ? "s" : ""}
          </div>

          {isFiltered && (
            <button
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#E87837] hover:bg-orange-50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Réinitialiser</span>
            </button>
          )}
        </div>
      </div>

      {/* Sélecteur de catégories sous forme de pilules adaptées au mobile */}
      <div className="pt-2 border-t border-slate-100">
        <div className="flex items-center gap-2 mb-2">
          <Filter className="w-3.5 h-3.5 text-[#526172]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#526172]">
            Filtrer par domaine
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onCategoryChange("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              selectedCategory === "all"
                ? "bg-[#102238] text-white shadow-xs"
                : "bg-[#F7F8F6] text-[#526172] hover:bg-slate-200 border border-[#E2E7EA]"
            }`}
          >
            Tous ({totalCount})
          </button>

          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? "bg-[#E87837] text-white shadow-xs"
                    : "bg-[#F7F8F6] text-[#526172] hover:bg-slate-200 border border-[#E2E7EA]"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
