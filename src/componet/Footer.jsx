import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLine, FaWeixin } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext"; // Import Context

const Footer = () => {
  const { t } = useLanguage(); // Initialize translation hook

  // Quick Links configuration mapping keys to their section IDs
  const quickLinks = [
    { key: "nav.home", href: "#hero" },
    { key: "nav.services", href: "#services" },
    { key: "nav.industries", href: "#industries" },
    { key: "nav.about", href: "#about" },
    { key: "nav.faq", href: "#faq" },
    { key: "nav.contact", href: "#contact" },
  ];

  // Services links configuration
  const serviceLinks = [
    "services.ocean.title",
    "services.air.title",
    "services.customs.title",
    "services.domestic.title",
    "services.cargo.title",
    "services.endtoend.title"
  ];

  return (
    <footer className="bg-[#0D1B2A] text-white" id="contact">
      {/* Top Grid mapping to .container and .footer-grid */}
      <div className="mx-auto w-[min(100%-32px,1440px)] md:w-[min(100%-48px,1440px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.9fr_1.15fr] gap-[42px] py-[70px] pb-[50px]">
          
          {/* Column 1: Brand Info */}
          <div>
            <a href="#hero" className="inline-block mb-[16px]">
              <img
                src="/images/logo_white.svg" 
                alt={t("common.company")}
                className="h-[76px] w-auto max-w-[210px] object-contain"
              />
            </a>
            
            <p className="m-0 text-white/72 text-[14px] leading-[1.75]">
              {t("footer.desc")}
            </p>
            
            <div className="mt-[24px] text-white/72 text-[14px] leading-[1.75]">
              <p className="m-0">{t("footer.member")}</p>
              <p className="m-0">{t("footer.registered")}</p>
            </div>

            {/* Socials */}
            <div className="flex gap-[10px] mt-[20px]">
              <a
                href="https://line.me/R/ti/p/@822oquhp"
                target="_blank"
                rel="noreferrer"
                aria-label="LINE"
                className="grid place-items-center w-[34px] h-[34px] rounded-full bg-[#1565C0] text-white transition-colors duration-200 hover:bg-[#F5A623] hover:text-[#0A2342]"
              >
                <FaLine className="w-[18px] h-[18px]" />
              </a>
              <a
                href="https://u.wechat.com/kGM1TRZz2UXcxtIpyEvLMFE?s=4"
                target="_blank"
                rel="noreferrer"
                aria-label="WeChat"
                className="grid place-items-center w-[34px] h-[34px] rounded-full bg-[#1565C0] text-white transition-colors duration-200 hover:bg-[#F5A623] hover:text-[#0A2342]"
              >
                <FaWeixin className="w-[18px] h-[18px]" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61590858144014"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid place-items-center w-[34px] h-[34px] rounded-full bg-[#1565C0] text-white transition-colors duration-200 hover:bg-[#F5A623] hover:text-[#0A2342]"
              >
                <FaFacebookF className="w-[16px] h-[16px]" />
              </a>
              <a
                href="https://www.instagram.com/seawaytrans.th"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid place-items-center w-[34px] h-[34px] rounded-full bg-[#1565C0] text-white transition-colors duration-200 hover:bg-[#F5A623] hover:text-[#0A2342]"
              >
                <FaInstagram className="w-[18px] h-[18px]" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="m-0 mb-[18px] text-white text-[15px] font-extrabold uppercase">
              {t("footer.quickLinks")}
            </h3>
            <ul className="grid gap-[8px] m-0 p-0 list-none">
              {quickLinks.map((item) => (
                <li key={item.key} className="flex items-start">
                  <a
                    href={item.href}
                    className="text-white/72 text-[14px] leading-[1.75] transition-colors duration-200 hover:text-[#F5A623]"
                  >
                    {t(item.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="m-0 mb-[18px] text-white text-[15px] font-extrabold uppercase">
              {t("services.title")}
            </h3>
            <ul className="grid gap-[8px] m-0 p-0 list-none">
              {serviceLinks.map((itemKey) => (
                <li key={itemKey} className="flex items-start">
                  <a
                    href="#services"
                    className="text-white/72 text-[14px] leading-[1.75] transition-colors duration-200 hover:text-[#F5A623]"
                  >
                    {t(itemKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="m-0 mb-[18px] text-white text-[15px] font-extrabold uppercase">
              {t("nav.contact")}
            </h3>
            <ul className="grid gap-[8px] m-0 p-0 list-none">
              <li className="flex items-start gap-[10px]">
                <Phone className="shrink-0 w-[18px] h-[18px] mt-[4px] text-[#F5A623]" strokeWidth={2.5} />
                <span className="text-white/72 text-[14px] leading-[1.75]">
                  +66 (0) 2 747 8801
                </span>
              </li>
              <li className="flex items-start gap-[10px]">
                <Mail className="shrink-0 w-[18px] h-[18px] mt-[4px] text-[#F5A623]" strokeWidth={2.5} />
                <span className="text-white/72 text-[14px] leading-[1.75] break-all">
                  seawaytransport.th@gmail.com
                </span>
              </li>
              <li className="flex items-start gap-[10px]">
                <MapPin className="shrink-0 w-[18px] h-[18px] mt-[4px] text-[#F5A623]" strokeWidth={2.5} />
                <span className="text-white/72 text-[14px] leading-[1.75]">
                  {t("footer.address")}
                </span>
              </li>
              <li className="flex items-start gap-[10px]">
                <Clock className="shrink-0 w-[18px] h-[18px] mt-[4px] text-[#F5A623]" strokeWidth={2.5} />
                <span className="text-white/72 text-[14px] leading-[1.75]">
                  {t("footer.hours")}
                </span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/12 py-[20px]">
        <div className="mx-auto w-[min(100%-32px,1440px)] md:w-[min(100%-48px,1440px)] flex flex-col md:flex-row justify-between items-center gap-[20px] text-white/65 text-[13px]">
          
          <span className="text-center md:text-left">
            {t("footer.copyright")}
          </span>
          
          <span className="flex gap-[18px]">
            <a href="#" className="transition-colors duration-200 hover:text-[#F5A623]">
              {t("footer.privacy")}
            </a>
            <a href="#" className="transition-colors duration-200 hover:text-[#F5A623]">
              {t("footer.terms")}
            </a>
          </span>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;