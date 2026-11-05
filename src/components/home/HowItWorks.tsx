import React from "react";
import { Search, FileText, MessageSquare } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Explorez les équipements",
      description:
        "Parcourez notre catalogue structuré en 5 domaines techniques ou utilisez la recherche pour cibler l'appareil souhaité.",
      icon: <Search className="w-6 h-6 text-[#102238]" />,
    },
    {
      number: "02",
      title: "Consultez les caractéristiques",
      description:
        "Accédez à la fiche complète avec photographie, description, domaine d'application et caractéristiques techniques.",
      icon: <FileText className="w-6 h-6 text-[#E87837]" />,
    },
    {
      number: "03",
      title: "Demandez des renseignements sur WhatsApp",
      description:
        "Cliquez pour initier un échange avec un message automatique contenant déjà le nom et la référence exacte du produit.",
      icon: <MessageSquare className="w-6 h-6 text-[#25D366]" />,
    },
  ];

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E87837] mb-2">
            <span>Processus simple et fluide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102238] tracking-tight">
            Comment faire votre demande ?
          </h2>
          <p className="mt-2 text-sm text-[#526172]">
            Une démarche directe et sans intermédiaire pour identifier votre matériel et obtenir vos
            conditions tarifaires en quelques instants.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative p-6 sm:p-7 rounded-2xl bg-[#F7F8F6] border border-[#E2E7EA] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                    {step.icon}
                  </div>
                  <span className="font-mono text-2xl font-black text-slate-300">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-bold text-base sm:text-lg text-[#102238] mb-2">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#526172] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-200/60 text-[11px] font-semibold text-[#102238]">
                Étape {idx + 1} sur 3
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
