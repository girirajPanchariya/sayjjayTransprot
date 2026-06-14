import React from "react";
import {
  Factory,
  Car,
  Cpu,
  ShoppingBag,
  ShoppingCart,
  UtensilsCrossed,
  FlaskConical,
  SlidersHorizontal,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext"; // Import Context

// Store the translation keys instead of hardcoded text
const industriesConfig = [
  {
    icon: Factory,
    textKey: "industries.1",
  },
  {
    icon: Car,
    textKey: "industries.2",
  },
  {
    icon: Cpu,
    textKey: "industries.3",
  },
  {
    icon: ShoppingBag,
    textKey: "industries.4",
  },
  {
    icon: ShoppingCart,
    textKey: "industries.5",
  },
  {
    icon: UtensilsCrossed,
    textKey: "industries.6",
  },
  {
    icon: FlaskConical,
    textKey: "industries.7",
  },
  {
    icon: SlidersHorizontal,
    textKey: "industries.8",
  },
];

const IndustriesSection = () => {
  const { t } = useLanguage(); // Initialize translation hook

  return (
    <section 
      className="py-[56px] md:py-[80px] bg-white scroll-mt-[96px]" 
      id="industries"
    >
      {/* Container mapping to .container */}
      <div className="mx-auto w-[min(100%-32px,1440px)] md:w-[min(100%-48px,1440px)]">

        {/* Heading mapping to .section-heading */}
        <div className="text-center mb-[34px]">
          
          {/* Eyebrow mapping to .eyebrow */}
          <span className="inline-flex items-center gap-[10px] mb-[10px] text-[#F5A623] text-[13px] font-extrabold tracking-[0.12em] uppercase before:content-[''] before:w-[38px] before:h-[3px] before:bg-[#F5A623]">
            {t("industries.eyebrow")}
          </span>

          {/* Title mapping to .section-title */}
          <h2 className="m-0 text-[#0A2342] font-['Roboto_Condensed',system-ui,sans-serif] text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.12] uppercase">
            {t("industries.title")}
          </h2>
        </div>

        {/* Grid mapping to .industries-grid (4 cols on desktop, 2 cols on tablet/mobile with adjusting gaps) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[12px] sm:gap-[18px]">

          {industriesConfig.map((industry, index) => {
            const Icon = industry.icon;

            return (
              // Card mapping to .card and .industry-card
              <article
                key={index}
                className="group grid place-items-center text-center min-h-[150px] p-[24px] bg-white border border-[#E2E8F0] rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.07)] transition-all duration-[220ms] hover:-translate-y-[4px] hover:bg-[#0A2342] cursor-pointer"
              >
                {/* Icon Box mapping to .industry-card__icon */}
                <div className="grid place-items-center w-[64px] h-[64px] mb-[12px] rounded-[8px] border border-[#1565C0]/22 bg-[#1565C0]/6">
                  {/* Icon mapping to .industry-card__icon .icon-line */}
                  <Icon
                    className="w-[40px] h-[40px] text-[#1565C0] transition-colors duration-[220ms] group-hover:text-white"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title mapping to .industry-card h3 */}
                <h3 className="m-0 mb-[14px] text-[#0A2342] text-[19px] font-extrabold transition-colors duration-[220ms] group-hover:text-white">
                  {t(industry.textKey)}
                </h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;