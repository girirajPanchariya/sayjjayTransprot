import React from "react";
import {
  Trophy,
  Globe2,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const statsConfig = [
  { icon: Trophy, prefix: "stat.1" },
  { icon: Globe2, prefix: "stat.2" },
  { icon: ShieldCheck, prefix: "stat.3" },
  { icon: Truck, prefix: "stat.4" },
];

const HomeHero = () => {
  const { t } = useLanguage();

  return (
    <>
      {/* 
        GLOBAL SCROLLING WATERMARK
        This stays perfectly centered on the screen no matter how far down the user scrolls.
        It is set to 3% opacity (opacity-[0.03]) and grayscale so it doesn't distract from text.
      */}
    
      {/* Hero Section */}
      <section className="relative min-h-[640px] overflow-hidden text-white" id="hero">
        
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://seaway-trans.vercel.app/images/cargo_ship_in_ocean_hero_image.webp"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          
          {/* Complex dual-gradient overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,35,66,0.9)_0%,rgba(10,35,66,0.72)_48%,rgba(10,35,66,0.48)_100%),linear-gradient(0deg,rgba(10,35,66,0.28),rgba(10,35,66,0))]"></div>
          
          {/* HERO EMBEDDED WATERMARK LAYER */}
          {/* <div className="absolute bottom-60 right-80 inset-0 z-10 flex items-center justify-end pr-10 lg:pr-32 pointer-events-none mix-blend-overlay">
            <img
              src="https://seaway-trans.vercel.app/images/logo.svg" 
              alt="Seaway Watermark"
              className="w-[800px] max-w-[80vw] opacity-30 grayscale" 
            />
          </div> */}
        </div>

        {/* Hero Content Inner */}
        <div className="relative z-10 flex min-h-[640px] items-center py-[84px] md:py-[96px] mx-auto w-[min(100%-48px,1440px)]">
          <div className="max-w-[820px]">
            {/* Badge */}
            <span className="inline-flex items-center gap-[10px] mb-[20px] border border-[#F5A623] rounded-[100px] px-[16px] py-[8px] bg-[#F5A623]/15 text-[#F5A623] text-[13px] font-extrabold uppercase tracking-[0.12em]">
              {t("hero.badge")}
            </span>

            {/* Title */}
            <h1 className="max-w-[720px] m-0 font-['Roboto_Condensed',system-ui,sans-serif] text-[clamp(40px,5vw,60px)] font-extrabold leading-[1.1] uppercase">
              <span className="block text-3xl">{t("hero.line1")}</span>
              <span className="block text-3xl text-[#F5A623]">{t("hero.line2")}</span>
              <span className="block text-3xl">{t("hero.line3")}</span>
            </h1>

            {/* Lead */}
            <p className="max-w-[700px] mt-[20px] mb-[28px] text-white/90 text-[17px] leading-[1.75]">
              {t("hero.lead")}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-[14px]">
              <a
                href="#quote-form"
                className="inline-flex items-center justify-center gap-[8px] min-h-[44px] rounded-[8px] px-[22px] py-[12px] text-[15px] font-extrabold leading-none transition-all duration-200 bg-[#F5A623] text-[#0A2342] shadow-[0_4px_16px_rgba(245,166,35,0.35)] hover:-translate-y-[2px] hover:bg-[#e09400] w-full sm:w-auto"
              >
                {t("hero.ctaQuote")}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-[8px] min-h-[44px] rounded-[8px] px-[22px] py-[12px] text-[15px] font-extrabold leading-none transition-all duration-200 bg-[#0A2342] text-white hover:-translate-y-[2px] w-full sm:w-auto"
              >
                {t("hero.ctaContact")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#0A2342] text-white">
        <div className="grid grid-cols-2 lg:grid-cols-4 mx-auto w-[min(100%-48px,1440px)]">
          {statsConfig.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="grid gap-[6px] justify-items-center py-[34px] px-[20px] text-center border-l border-white/15 lg:first:border-l-0 max-lg:nth-child(odd):border-l-0"
              >
                <Icon className="w-[28px] h-[28px] sm:w-[36px] sm:h-[36px] mb-[4px] text-[#F5A623]" />

                <h3 className="text-[#F5A623] text-[30px] sm:text-[42px] font-extrabold leading-none">
                  {t(`${item.prefix}.value`)}
                </h3>

                <p className="text-[13px] sm:text-[16px] font-extrabold m-0">
                  {t(`${item.prefix}.title`)}
                </p>

                <p className="text-white/75 text-[13px] m-0">
                  {t(`${item.prefix}.desc`)}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default HomeHero;