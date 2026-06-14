import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext"; // Import Context

// We use an array of numbers to map through the keys in translations.js
// (e.g., faq.1.q, faq.2.q, etc.)
const faqItems = [1, 2, 3, 4, 5];

export default function FAQ() {
  const { t } = useLanguage(); // Initialize translation hook
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#eef4fb] py-20 px-4" id="faq">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <p className="text-orange-500 font-semibold uppercase">
          {t("faq.eyebrow")}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#0A2342] mt-2 uppercase">
          {t("faq.title")}
        </h2>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqItems.map((num, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
            >
              {/* Header */}
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center px-6 py-5 text-left"
              >
                <span className="font-semibold text-[#0A2342]">
                  {t(`faq.${num}.q`)}
                </span>

                <span className="text-orange-500">
                  {isOpen ? <X size={20} /> : <Plus size={20} />}
                </span>
              </button>

              {/* Body */}
              {isOpen && (
                <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">
                  {t(`faq.${num}.a`)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}