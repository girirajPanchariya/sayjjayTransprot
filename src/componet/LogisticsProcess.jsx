import React from "react";
import {
  ClipboardList,
  FileCheck,
  Truck,
  ClipboardCheck,
  Ship,
  MapPin,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext"; // Import Context

// We only need to store the IDs and Icons here now.
// The text will be pulled dynamically from translations.js
const steps = [
  { id: 1, icon: ClipboardList },
  { id: 2, icon: FileCheck },
  { id: 3, icon: Truck },
  { id: 4, icon: ClipboardCheck },
  { id: 5, icon: Ship },
  { id: 6, icon: MapPin },
];

const LogisticsProcess = () => {
  const { t } = useLanguage(); // Initialize translation hook

  return (
    <section 
      className="py-[56px] md:py-[80px] bg-white scroll-mt-[96px]" 
      id="process"
    >
      {/* Container mapping to .process-container and responsive media queries */}
      <div className="mx-auto max-md:w-[min(100%-32px,360px)] md:w-[min(100%-48px,1180px)]">
        
        {/* Header mapping to .process-heading */}
        <div className="text-center mb-[40px]">
          
          {/* Eyebrow */}
          <span className="inline-flex items-center gap-[10px] mb-[10px] text-[#F5A623] text-[13px] font-extrabold tracking-[0.12em] uppercase before:content-[''] before:w-[38px] before:h-[3px] before:bg-[#F5A623]">
            {t("process.eyebrow")}
          </span>

          {/* Title */}
          <h2 className="m-0 text-[#0A2342] font-['Roboto_Condensed',system-ui,sans-serif] text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.12] uppercase">
            {t("process.title")}
          </h2>

          {/* Subtitle mapping to .process-subtitle */}
          <p className="mt-[10px] mx-auto w-[min(100%,520px)] text-[#4A5568] text-[16px] leading-[1.7]">
            {t("process.lead")}
          </p>
        </div>

        {/* Timeline wrapper mapping to .process-timeline */}
        <div className="flex justify-center w-full mx-auto md:items-start max-md:flex-col max-md:items-start max-md:max-w-[320px]">
          
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <React.Fragment key={step.id}>
                {/* Process Step mapping to .process-step */}
                <article className="group flex flex-col items-center text-center shrink-0 md:basis-[90px] max-md:flex-row max-md:w-full max-md:min-h-[70px] max-md:gap-[18px] max-md:text-left">
                  
                  {/* Circle mapping to .process-circle */}
                  <div className="flex shrink-0 items-center justify-center border border-[#E2E8F0] rounded-full bg-white text-[#0A2342] shadow-[0_2px_12px_rgba(0,0,0,0.07)] transition-all duration-200 origin-center group-hover:border-[#0A2342] group-hover:text-[#F5A623] group-hover:scale-[1.06] w-[90px] h-[90px] max-md:w-[70px] max-md:h-[70px]">
                    <Icon className="w-[36px] h-[36px] max-md:w-[28px] max-md:h-[28px]" strokeWidth={1.5} />
                  </div>

                  {/* Label mapping to .process-label */}
                  <div className="flex flex-col items-center text-center md:mt-[12px] max-md:items-start max-md:mt-0 max-md:text-left">
                    <span className="mb-[2px] text-[#0A2342] text-[14px] font-extrabold leading-[1.25]">
                      {step.id}
                    </span>
                    {/* Replicating the pre-line whitespace split for Title & Subtitle */}
                    <span className="text-[#4A5568] text-[13px] font-bold leading-[1.5] whitespace-pre-line">
                      {t(`process.${step.id}.title`)}
                      {"\n"}
                      {t(`process.${step.id}.sub`)}
                    </span>
                  </div>
                </article>

                {/* Connector mapping to .process-connector (renders between items) */}
                {index < steps.length - 1 && (
                  <div 
                    className="flex items-center shrink-0 md:flex-auto md:basis-[60px] md:max-w-[80px] md:min-w-[40px] md:h-[2px] md:mt-[44px] max-md:flex-col max-md:basis-[30px] max-md:w-[70px] max-md:min-w-[70px] max-md:max-w-[70px] max-md:h-[30px] max-md:mt-0"
                    aria-hidden="true"
                  >
                    {/* Dashed Line mapping to .process-connector__line */}
                    <span className="block flex-auto origin-left md:w-full md:border-t-[2px] md:border-dashed md:border-[#718096] max-md:origin-top max-md:h-full max-md:border-l-[2px] max-md:border-dashed max-md:border-[#718096]"></span>
                    
                    {/* Dot mapping to .process-connector__dot */}
                    <span className="block shrink-0 w-[7px] h-[7px] rounded-full bg-[#718096] origin-center"></span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default LogisticsProcess;