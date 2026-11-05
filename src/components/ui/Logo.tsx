import React from "react";
import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function Logo({ variant = "dark", showTagline = true, className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link href="/" className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}>
      {/* Monogramme vectoriel K géométrique : robustesse, précision et équipement */}
      <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#102238] shadow-sm border border-[#172F49] transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          aria-hidden="true"
        >
          {/* Ligne verticale robuste (colonne vertébrale technique) */}
          <rect x="7" y="7" width="5" height="22" rx="1.5" fill="#FFFFFF" />
          {/* Branche supérieure diagonale (orange cuivre industriel) */}
          <path
            d="M27 9L15 20H12L22 9H27Z"
            fill="#E87837"
          />
          {/* Branche inférieure diagonale (précision géométrique) */}
          <path
            d="M14.5 17L27 29H22L11 18H14.5Z"
            fill="#F7F8F6"
          />
          {/* Point d'ancrage technique */}
          <circle cx="25" cy="11" r="1.5" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`font-black tracking-tight text-xl ${
              isLight ? "text-white" : "text-[#102238]"
            }`}
          >
            KALYA
          </span>
          <span className="font-semibold text-xs tracking-wider uppercase px-1.5 py-0.5 rounded bg-[#E87837] text-white">
            ÉQUIPEMENTS
          </span>
        </div>
        {showTagline && (
          <span
            className={`text-[10px] tracking-normal mt-1 leading-tight font-medium ${
              isLight ? "text-slate-300" : "text-[#526172]"
            }`}
          >
            L&apos;équipement de vos ambitions
          </span>
        )}
      </div>
    </Link>
  );
}
