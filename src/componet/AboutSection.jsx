import React from "react";
import {
  ShieldCheck,
  CalendarDays,
  BadgeCheck,
  Globe2,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext"; // Import Context

// Store the translation keys instead of hardcoded text
const features = [
  {
    icon: ShieldCheck,
    textKey: "about.card1",
  },
  {
    icon: CalendarDays,
    textKey: "about.card2",
  },
  {
    icon: BadgeCheck,
    textKey: "about.card3",
  },
  {
    icon: Globe2,
    textKey: "about.card4",
  },
];

const AboutSection = () => {
  const { t } = useLanguage(); // Initialize translation hook

  return (
    <section 
      className="py-[56px] md:py-[80px] bg-white scroll-mt-[96px]" 
      id="about"
    >
      <div className="mx-auto w-[min(100%-48px,1440px)] ">
        
        <div className="grid grid-cols-1 min-[861px]:grid-cols-[minmax(360px,0.85fr)_minmax(0,1fr)] items-center gap-[58px]">
          
          <div className="relative overflow-hidden rounded-[8px] shadow-[0_8px_32px_rgba(10,35,66,0.14)] w-full min-h-[390px] max-sm:min-h-0 max-sm:aspect-square">
            <img
              src="https://seaway-trans.vercel.app/images/contrainers_2.webp"
              alt={t("about.eyebrow")}
              className="w-full h-full object-cover min-h-[390px] max-sm:min-h-0"
              loading="lazy"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-[10px] mb-[10px] text-[#F5A623] text-[13px] font-extrabold tracking-[0.12em] uppercase before:content-[''] before:w-[38px] before:h-[3px] before:bg-[#F5A623]">
              {t("about.eyebrow")}
            </span>

            <h2 className="m-0 mb-[18px] text-[#0A2342] text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.15] uppercase">
              {t("about.title")}
            </h2>

            <p className="m-0 mb-[18px] text-[#4A5568] text-[16px] leading-[1.75]">
              {t("about.body1")}
            </p>

            <p className="m-0 mb-[18px] text-[#4A5568] text-[16px] leading-[1.75]">
              {t("about.body2")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] my-[26px]">
              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-start gap-[10px] border border-[#E2E8F0] rounded-[8px] p-[14px] bg-white text-[#0A2342] text-[14px] font-extrabold"
                  >
                    <Icon className="w-[20px] h-[20px] mt-[1px] text-[#F5A623] shrink-0" />
                    <span>{t(item.textKey)}</span>
                  </div>
                );
              })}
            </div>

            <a 
              href="#quote-form"
              className="inline-flex items-center justify-center gap-[8px] min-h-[44px] rounded-[8px] px-[22px] py-[12px] text-[15px] font-extrabold leading-none bg-[#0A2342] text-white transition-all duration-200 hover:-translate-y-[2px] w-max"
            >
              <span>{t("about.cta")}</span>
              <ArrowRight className="w-[18px] h-[18px]" />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;