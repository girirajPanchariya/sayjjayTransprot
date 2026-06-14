import React, { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext"; // Import Context

// Assuming you are using Vite, this imports the raw SVG string
import rawMapSvg from "../assets/world-map.svg?raw";

// Use translation keys instead of hardcoded English words
const coverageAreaKeys = [
  "coverage.1", // Thailand
  "coverage.2", // ASEAN
  "coverage.3", // China
  "coverage.4", // Europe
  "coverage.5", // USA
  "coverage.6", // Middle East
];

export default function CoverageMap() {
  const { t } = useLanguage(); // Initialize translation hook
  const mapContainerRef = useRef(null);

  useEffect(() => {
    if (mapContainerRef.current) {
      const svg = mapContainerRef.current.querySelector("svg");
      
      if (svg) {
        // Ensure the SVG has a viewBox so it scales responsively
        const w = svg.getAttribute("width") || "1009.7";
        const h = svg.getAttribute("height") || "666";
        
        if (!svg.getAttribute("viewBox")) {
          svg.setAttribute("viewBox", `0 0 ${parseFloat(w)} ${parseFloat(h)}`);
        }
        
        svg.removeAttribute("width");
        svg.removeAttribute("height");
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

        // Apply the animation class to all paths/polygons
        const paths = svg.querySelectorAll("path, polygon");
        paths.forEach((path, index) => {
          path.classList.add("animate-map-path");
          // Optional: Add a slight stagger so they don't all pulse at the exact same millisecond
          path.style.animationDelay = `${(index % 10) * 0.15}s`;
        });
      }
    }
  }, []);

  return (
    <section
      className="py-[56px] md:py-[80px] bg-white scroll-mt-[96px]"
      id="coverage"
    >
      <div className="mx-auto w-[min(100%-32px,1440px)] md:w-[min(100%-48px,1440px)]">
        
        {/* Heading */}
        <div className="text-center mb-[34px]">
          <span className="inline-flex items-center gap-[10px] mb-[10px] text-[#F5A623] text-[13px] font-extrabold tracking-[0.12em] uppercase before:content-[''] before:w-[38px] before:h-[3px] before:bg-[#F5A623]">
            {t("coverage.eyebrow")}
          </span>

          <h2 className="m-0 text-[#0A2342] font-['Roboto_Condensed',system-ui,sans-serif] text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.12] uppercase">
            {t("coverage.title")}
          </h2>
        </div>

        {/* Map Card */}
        <div className="overflow-hidden bg-white border border-[#E2E8F0] rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.07)]">
          
          {/* Map Image Frame */}
          <div className="flex items-center justify-center p-[20px] md:p-[32px_40px] bg-white overflow-hidden min-h-[380px]">
            <div
              ref={mapContainerRef}
              className="w-full max-w-[760px] mx-auto shrink-0
                [&_svg]:block [&_svg]:w-full [&_svg]:h-auto 
                [&_path]:transition-all [&_path]:duration-[250ms] [&_path]:ease-in-out 
                [&_path:hover]:stroke-[#1b1b1a] [&_path:hover]:stroke-[2px] [&_path:hover]:cursor-pointer
                [&_polygon]:transition-all [&_polygon]:duration-[250ms] [&_polygon]:ease-in-out 
                [&_polygon:hover]:stroke-[#1b1b1a] [&_polygon:hover]:stroke-[2px] [&_polygon:hover]:cursor-pointer"
              dangerouslySetInnerHTML={{ __html: rawMapSvg }}
            />
          </div>

          {/* Coverage List - Updated with flex, h-full, and min-h-[84px] to prevent layout jumping */}
          <div className="grid grid-cols-3 min-[1100px]:grid-cols-6 gap-[12px] px-[24px] pb-[28px]">
            {coverageAreaKeys.map((key) => (
              <div
                key={key}
                className="flex flex-col items-center justify-start gap-[6px] text-center p-[14px_6px] bg-white border border-[#E2E8F0] rounded-[8px] text-[#0A2342] text-[13px] sm:text-[14px] font-extrabold h-full min-h-[84px]"
              >
                <MapPin className="shrink-0 w-[24px] h-[24px] text-[#F5A623]" strokeWidth={2} />
                <span className="leading-[1.25]">{t(key)}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}