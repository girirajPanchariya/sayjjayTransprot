import React from "react";
import {
  Ship,
  Plane,
  FileCheck2,
  Truck,
  Package,
  Network,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext"; // Import Context

// Store the translation key prefixes and item counts instead of hardcoded text
const servicesConfig = [
  { icon: Ship, prefix: "services.ocean", count: 4 },
  { icon: Plane, prefix: "services.air", count: 3 },
  { icon: FileCheck2, prefix: "services.customs", count: 4 },
  { icon: Truck, prefix: "services.domestic", count: 3 },
  { icon: Package, prefix: "services.cargo", count: 3 },
  { icon: Network, prefix: "services.endtoend", count: 3 },
];

const ServicesSection = () => {
  const { t } = useLanguage(); // Initialize translation hook

  return (
    <section 
      className="bg-[#EEF4FB] py-[56px] md:py-[80px] scroll-mt-[96px]" 
      id="services"
    >
      <div className="mx-auto w-[min(100%-32px,1440px)] md:w-[min(100%-48px,1440px)]">
        
        {/* Section Heading mapping to .section-heading */}
        <div className="text-center mb-[34px]">
          
          {/* Eyebrow mapping to .eyebrow */}
          <span className="inline-flex items-center gap-[10px] mb-[10px] text-[#F5A623] text-[13px] font-extrabold tracking-[0.12em] uppercase before:content-[''] before:w-[38px] before:h-[3px] before:bg-[#F5A623]">
            {t("services.eyebrow")}
          </span>

          {/* Title mapping to .section-title */}
          <h2 className="m-0 text-[#0A2342] font-['Roboto_Condensed',system-ui,sans-serif] text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.12] uppercase">
            {t("services.title")}
          </h2>

          {/* Lead paragraph mapping to .section-lead */}
          <p className="mt-[10px] mx-auto max-w-[680px] text-[#4A5568] text-[16px] leading-[1.7]">
            {t("services.lead")}
          </p>
        </div>

        {/* Services Grid mapping to .services-grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          {servicesConfig.map((service, index) => {
            const Icon = service.icon;

            return (
              // Service Card mapping to .card and .service-card
              <article
                key={index}
                className="group relative overflow-hidden bg-white border border-[#E2E8F0] rounded-[8px] p-[30px] shadow-[0_2px_12px_rgba(0,0,0,0.07)] transition-all duration-[220ms] hover:-translate-y-[6px] hover:shadow-[0_8px_32px_rgba(10,35,66,0.14)]"
              >
                {/* Hover Gradient Top Bar mapping to .service-card::before */}
                <div className="absolute top-0 right-0 left-0 h-[4px] bg-gradient-to-r from-[#0A2342] to-[#1565C0] opacity-0 transition-opacity duration-200 group-hover:opacity-100"></div>

                {/* Icon mapping to .service-card__icon */}
                <div className="grid place-items-center w-[64px] h-[64px] mb-[18px] border border-[#1565C0]/22 rounded-[8px] bg-[#1565C0]/5">
                  <Icon className="w-[28px] h-[28px] text-[#1565C0]" />
                </div>

                {/* Title mapping to .service-card h3 */}
                <h3 className="m-0 mb-[14px] text-[#0A2342] text-[19px] font-extrabold">
                  {t(`${service.prefix}.title`)}
                </h3>

                {/* List mapping to .service-card ul */}
                <ul className="grid gap-[8px] m-0 p-0 list-none">
                  {Array.from({ length: service.count }).map((_, i) => (
                    // List item mapping to .service-card li 
                    <li
                      key={i}
                      className="relative pl-[16px] text-[#1A1A2E] text-[14px] leading-[1.45] before:absolute before:top-[0.6em] before:left-0 before:w-[6px] before:h-[6px] before:rounded-full before:bg-[#0A2342]"
                    >
                      {t(`${service.prefix}.${i + 1}`)}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;