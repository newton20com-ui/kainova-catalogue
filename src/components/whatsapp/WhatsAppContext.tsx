"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { siteConfig } from "@/config/site";

interface WhatsAppModalData {
  isOpen: boolean;
  productName?: string;
  productReference?: string;
  customMessage?: string;
}

interface WhatsAppContextType {
  openWhatsApp: (params?: { productName?: string; productReference?: string; customMessage?: string }) => void;
  closeWhatsApp: () => void;
  modalData: WhatsAppModalData;
}

const WhatsAppContext = createContext<WhatsAppContextType | undefined>(undefined);

export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const [modalData, setModalData] = useState<WhatsAppModalData>({
    isOpen: false,
  });

  const openWhatsApp = ({
    productName,
    productReference,
    customMessage,
  }: { productName?: string; productReference?: string; customMessage?: string } = {}) => {
    // Si un vrai numéro est configuré, ouvrir directement WhatsApp
    const hasConfiguredPhone = siteConfig.whatsapp.phoneNumber && siteConfig.whatsapp.phoneNumber.trim().length > 5;

    let message = "";
    if (customMessage) {
      message = customMessage;
    } else if (productName && productReference) {
      message = siteConfig.whatsapp.productInquiryTemplate(productName, productReference);
    } else {
      message = siteConfig.whatsapp.defaultMessage;
    }

    if (hasConfiguredPhone) {
      const cleanPhone = siteConfig.whatsapp.phoneNumber.replace(/[^0-9]/g, "");
      const encodedMsg = encodeURIComponent(message);
      const url = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      // Mode simulation de démonstration KAINOVA WEB
      setModalData({
        isOpen: true,
        productName,
        productReference,
        customMessage: message,
      });
    }
  };

  const closeWhatsApp = () => {
    setModalData((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <WhatsAppContext.Provider value={{ openWhatsApp, closeWhatsApp, modalData }}>
      {children}
    </WhatsAppContext.Provider>
  );
}

export function useWhatsApp() {
  const context = useContext(WhatsAppContext);
  if (!context) {
    throw new Error("useWhatsApp must be used within a WhatsAppProvider");
  }
  return context;
}
