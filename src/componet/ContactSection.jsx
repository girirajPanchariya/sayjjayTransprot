import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  MessageSquare,
} from "lucide-react";
import { FiFacebook, FiInstagram } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext"; // Import Context

const ContactSection = () => {
  const { t } = useLanguage(); // Initialize translation hook

  return (
    <section
      id="find-us"
      className="py-[56px] md:py-[80px] bg-[#f8fafc] scroll-mt-[96px]"
    >
      <div className="mx-auto w-[min(100%-32px,1440px)] md:w-[min(100%-48px,1440px)]">
        
        {/* Header */}
        <div className="text-center mb-[34px]">
          <span className="inline-flex items-center gap-[10px] mb-[10px] text-[#F5A623] text-[13px] font-extrabold tracking-[0.12em] uppercase before:content-[''] before:w-[38px] before:h-[3px] before:bg-[#F5A623]">
            {t("contact.eyebrow")}
          </span>

          <h2 className="m-0 text-[#0A2342] font-['Roboto_Condensed',system-ui,sans-serif] text-[clamp(28px,3vw,42px)] font-extrabold leading-[1.12] uppercase">
            {t("contact.title")}
          </h2>

          <p className="mt-[10px] mx-auto max-w-[680px] text-[#4A5568] text-[16px] leading-[1.7]">
            {t("contact.lead")}
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-[28px] items-stretch">
          
          <div className="h-full p-[22px] sm:p-[30px] bg-white border border-[#E2E8F0] rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.07)]">
            <h3 className="m-0 mb-[18px] text-[#0A2342] text-[17px] font-extrabold uppercase tracking-[0.02em]">
              {t("contact.info")}
            </h3>

            <ul className="grid gap-[14px] m-0 mb-[4px] p-0 list-none">
              <li className="flex items-start gap-[12px] text-[#1A1A2E] text-[15px] leading-[1.55]">
                <Phone className="shrink-0 w-[20px] h-[20px] mt-[2px] text-[#F5A623]" strokeWidth={2.5} />
                <a href="tel:+6627478801" className="transition-colors duration-[180ms] hover:text-[#1565C0]">
               +66 27478801-5
                </a>
              </li>

              <li className="flex items-start gap-[12px] text-[#1A1A2E] text-[15px] leading-[1.55]">
                <Mail className="shrink-0 w-[20px] h-[20px] mt-[2px] text-[#F5A623]" strokeWidth={2.5} />
                <a href="mailto:seawaytransport.th@gmail.com" className="transition-colors duration-[180ms] hover:text-[#1565C0] break-all">
                  seawaytransport.th@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-[12px] text-[#1A1A2E] text-[15px] leading-[1.55]">
                <MapPin className="shrink-0 w-[20px] h-[20px] mt-[2px] text-[#F5A623]" strokeWidth={2.5} />
                <div>
                  {t("common.company")}
                  <br />
                  {t("footer.address")}
                </div>
              </li>

             <li className="flex items-start gap-[12px] text-[#1A1A2E] text-[15px] leading-[1.55]">
  <Clock className="shrink-0 w-[20px] h-[20px] mt-[2px] text-[#F5A623]" strokeWidth={2.5} />
  <div>
    {t("footer.hours")}
  </div>
</li>
            </ul>

            <h3 className="mt-[28px] pt-[22px] border-t border-[#E2E8F0] m-0 mb-[18px] text-[#0A2342] text-[17px] font-extrabold uppercase tracking-[0.02em]">
              {t("contact.social")}
            </h3>

            <div className="flex flex-wrap gap-[10px] mb-[24px]">
              <a href="https://line.me/R/ti/p/@822oquhp" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-[7px] p-[8px_16px] border border-[#E2E8F0] rounded-[8px] bg-white text-[#0A2342] text-[13px] font-bold transition-all duration-[180ms] hover:bg-[#0A2342] hover:border-[#0A2342] hover:text-white hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(10,35,66,0.18)]">
                <MessageCircle className="w-[18px] h-[18px] text-[#1565C0] transition-colors duration-[180ms] group-hover:text-white" />
                LINE
              </a>
              <a href="https://u.wechat.com/kGM1TRZz2UXcxtIpyEvLMFE?s=4" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-[7px] p-[8px_16px] border border-[#E2E8F0] rounded-[8px] bg-white text-[#0A2342] text-[13px] font-bold transition-all duration-[180ms] hover:bg-[#0A2342] hover:border-[#0A2342] hover:text-white hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(10,35,66,0.18)]">
                <MessageSquare className="w-[18px] h-[18px] text-[#1565C0] transition-colors duration-[180ms] group-hover:text-white" />
                WeChat
              </a>
              <a href="https://www.facebook.com/profile.php?id=61590858144014" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-[7px] p-[8px_16px] border border-[#E2E8F0] rounded-[8px] bg-white text-[#0A2342] text-[13px] font-bold transition-all duration-[180ms] hover:bg-[#0A2342] hover:border-[#0A2342] hover:text-white hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(10,35,66,0.18)]">
                <FiFacebook className="w-[18px] h-[18px] text-[#1565C0] transition-colors duration-[180ms] group-hover:text-white" />
                Facebook
              </a>
              <a href="https://www.instagram.com/seawaytrans.th" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-[7px] p-[8px_16px] border border-[#E2E8F0] rounded-[8px] bg-white text-[#0A2342] text-[13px] font-bold transition-all duration-[180ms] hover:bg-[#0A2342] hover:border-[#0A2342] hover:text-white hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(10,35,66,0.18)]">
                <FiInstagram className="w-[18px] h-[18px] text-[#1565C0] transition-colors duration-[180ms] group-hover:text-white" />
                Instagram
              </a>
            </div>

            <div className="grid grid-cols-2 gap-[12px] sm:gap-[16px]">
              <div className="flex flex-col items-center gap-[10px] p-[18px_14px] border border-[#E2E8F0] rounded-[10px] bg-white transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_8px_32px_rgba(10,35,66,0.14)]">
                <div className="flex items-center gap-[8px]">
                  <MessageCircle className="w-[22px] h-[22px] text-[#1565C0]" />
                  <span className="text-[#0A2342] text-[15px] font-extrabold">LINE ID</span>
                </div>
                <img src="\src\assets\line_qr.webp" alt="LINE QR Code" className="w-[120px] h-[120px] rounded-[8px] object-cover border border-[#E2E8F0]" loading="lazy" />
                <span className="text-[#4A5568] text-[12px] font-semibold">{t("contact.scan")}</span>
              </div>
              <div className="flex flex-col items-center gap-[10px] p-[18px_14px] border border-[#E2E8F0] rounded-[10px] bg-white transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_8px_32px_rgba(10,35,66,0.14)]">
                <div className="flex items-center gap-[8px]">
                  <MessageSquare className="w-[22px] h-[22px] text-[#1565C0]" />
                  <span className="text-[#0A2342] text-[15px] font-extrabold">WeChat</span>
                </div>
                <img src="\src\assets\wechat_qr.webp" alt="WeChat QR Code" className="w-[120px] h-[120px] rounded-[8px] object-cover border border-[#E2E8F0]" loading="lazy" />
                <span className="text-[#4A5568] text-[12px] font-semibold">{t("contact.scan")}</span>
              </div>
            </div>
          </div>

          <div className="h-full min-h-[280px] sm:min-h-[420px] overflow-hidden bg-white border border-[#E2E8F0] rounded-[8px] shadow-[0_2px_12px_rgba(0,0,0,0.07)]">
            <iframe
              className="block w-full h-full min-h-[280px] sm:min-h-[420px] border-0 rounded-[8px]"
              title="Seaway Transport Thailand Office Location"
              src="https://maps.google.com/maps?width=100%25&height=100%25&hl=en&q=Seaway%20Transport%20(Thailand)%20Co.,%20LTD.Bang%20Na%20Nuea,%20Bang%20Na,%20Bangkok%2010260,%20Thailand&t=&z=10&ie=UTF8&iwloc=B&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;