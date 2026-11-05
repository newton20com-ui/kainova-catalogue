"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { useWhatsApp } from "./WhatsAppContext";

interface WhatsAppButtonProps {
  productName?: string;
  productReference?: string;
  customMessage?: string;
  label?: string;
  variant?: "primary" | "copper" | "navy" | "outline" | "compact";
  className?: string;
  showIcon?: boolean;
}

export function WhatsAppButton({
  productName,
  productReference,
  customMessage,
  label = "Demander sur WhatsApp",
  variant = "primary",
  className = "",
  showIcon = true,
}: WhatsAppButtonProps) {
  const { openWhatsApp } = useWhatsApp();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    openWhatsApp({ productName, productReference, customMessage });
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-sm hover:shadow";
      case "copper":
        return "bg-[#E87837] hover:bg-[#D06325] text-white shadow-sm hover:shadow";
      case "navy":
        return "bg-[#102238] hover:bg-[#172F49] text-white shadow-sm hover:shadow";
      case "outline":
        return "bg-transparent border border-[#25D366] text-[#128C7E] hover:bg-[#25D366]/10";
      case "compact":
        return "bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs px-3 py-1.5";
      default:
        return "bg-[#25D366] text-white";
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 active:scale-95 cursor-pointer rounded-xl ${
        variant === "compact" ? "text-xs py-1.5 px-3" : "text-sm py-2.5 px-4"
      } ${getVariantStyles()} ${className}`}
    >
      {showIcon && (
        <MessageSquare
          className={variant === "compact" ? "w-3.5 h-3.5 fill-current" : "w-4 h-4 fill-current"}
          aria-hidden="true"
        />
      )}
      <span>{label}</span>
    </button>
  );
}
