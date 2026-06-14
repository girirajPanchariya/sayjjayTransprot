import React, { useState, useEffect } from "react";
import { Globe, ClipboardList, Menu, X, ChevronDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext"; // Import Context

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage(); // Use Context

  // Updated menuItems to include dropdown support for E-Services
  const menuItems = [
    { key: "nav.home", href: "#hero" },
    { key: "nav.services", href: "#services" },
    { key: "nav.industries", href: "#industries" },
    { 
      key: "nav.eservices", 
      dropdown: [
        { key: "nav.tracking_portal", href: "https://tracking.example.com", external: true },
        { key: "nav.shipping_lines", href: "https://shipping.example.com", external: true }
      ] 
    },
    { key: "nav.about", href: "#about" },
    { key: "nav.faq", href: "#faq" },
    { key: "nav.contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`sticky top-0 z-[70] h-[72px] border-b border-[#E2E8F0]/55 bg-white/96 transition-shadow duration-250 ${scrolled ? "shadow-[0_2px_16px_rgba(0,0,0,0.1)]" : ""}`}>
        <div className="mx-auto flex h-full w-[min(100%-48px,1440px)] items-center justify-between gap-[22px]">
          
          <a href="#hero" className="flex shrink-0 min-w-0 items-center text-[#0A2342]">
            <img src="https://seaway-trans.vercel.app/images/logo.svg" alt="Company Logo" className="block h-[60px] md:h-[82px] w-auto max-w-[150px] md:max-w-[190px] object-contain" />
          </a>

          <nav className="hidden lg:flex items-center gap-[24px] text-[13px] font-extrabold text-[#0A2342]">
            {menuItems.map((item, index) => (
              item.dropdown ? (
                // Dropdown Menu Item for E-Services
                <div key={item.key} className="relative py-2 group cursor-pointer">
                  <div className="flex items-center gap-1">
                    {t(item.key)}
                    <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                  </div>
                  {/* Underline effect */}
                  <span className="absolute bottom-[2px] left-0 right-0 h-[2px] bg-[#F5A623] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100" />
                  
                  {/* Dropdown Content */}
                  <div className="absolute top-full left-0 mt-[2px] w-48 rounded-lg bg-white shadow-lg border border-[#E2E8F0]/55 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-2 flex flex-col">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.key}
                          href={subItem.href}
                          target={subItem.external ? "_blank" : "_self"}
                          rel={subItem.external ? "noopener noreferrer" : ""}
                          className="px-4 py-2 text-[13px] font-extrabold text-[#0A2342] hover:bg-gray-50 hover:text-[#F5A623] transition-colors"
                        >
                          {t(subItem.key)}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                // Standard Nav Item
                <a key={item.key} href={item.href} className="relative py-2 group">
                  {t(item.key)}
                  <span className={`absolute bottom-[2px] left-0 right-0 h-[2px] bg-[#F5A623] origin-left transition-transform duration-200 ${index === 0 ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </a>
              )
            ))}
          </nav>

          <div className="flex items-center gap-[10px]">
            {/* 3-Language Toggle */}
            <div className="hidden md:grid w-[140px] h-[32px] grid-cols-[30px_1fr_1fr_1fr] overflow-hidden rounded-lg border border-[#0A2342] bg-white">
              <div className="flex items-center justify-center border-r border-[#0A2342]/20">
                <Globe className="w-[15px] h-[15px] text-[#0A2342]" />
              </div>
              <button onClick={() => setLang('en')} className={`border-0 text-[12px] font-extrabold transition-colors ${lang === 'en' ? 'bg-[#0A2342] text-white' : 'bg-transparent text-[#0A2342] hover:bg-gray-50'}`}>
                EN
              </button>
              <button onClick={() => setLang('th')} className={`border-0 border-l border-r border-[#0A2342]/20 text-[12px] font-extrabold transition-colors ${lang === 'th' ? 'bg-[#0A2342] text-white' : 'bg-transparent text-[#0A2342] hover:bg-gray-50'}`}>
                TH
              </button>
              <button onClick={() => setLang('zh')} className={`border-0 text-[12px] font-extrabold transition-colors ${lang === 'zh' ? 'bg-[#0A2342] text-white' : 'bg-transparent text-[#0A2342] hover:bg-gray-50'}`}>
                ZH
              </button>
            </div>

            <a href="#quote-form" className="hidden md:inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg bg-[#F5A623] px-[22px] py-[12px] text-[15px] font-extrabold leading-none text-[#0A2342] shadow-[0_4px_16px_rgba(245,166,35,0.35)] transition-all duration-200 hover:-translate-y-[2px] hover:bg-[#e09400]">
              <ClipboardList className="w-[18px] h-[18px]" />
              <span>{t("nav.quote")}</span>
            </a>

            <button className="lg:hidden grid place-items-center w-[42px] h-[42px] rounded-lg border border-[#E2E8F0] bg-white text-[#0A2342]" onClick={() => setOpen(true)}>
              <Menu className="w-[24px] h-[24px]" />
            </button>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu omitted for brevity */}
    </>
  );
};

export default Navbar;