import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Lock } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "../context/LanguageContext";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function FreightQuote() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_t9tjd2w",
        "template_bhtlyxo",
        {
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          type: formData.type,
          message: formData.message,
        },
        "Y9Uw1CjLvDYSztfU9"
      )
      .then(() => {
        alert("Message sent successfully!");

        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          type: "",
          message: "",
        });
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to send message.");
      });
  };

  return (
    <section
      className="relative overflow-hidden bg-[#0A2342] text-white py-[56px] md:py-[80px] scroll-mt-[96px]"
      id="quote-form"
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,35,66,0.95),rgba(10,35,66,0.78)),url('https://images.unsplash.com/photo-1586528116311-ad8ed716d40a?w=1600')] bg-cover bg-center z-0"></div>

      <div className="relative z-10 mx-auto w-[min(100%-32px,1440px)] md:w-[min(100%-48px,1440px)]">
        <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-[48px] items-start">
          {/* Left Section */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="inline-flex items-center gap-[10px] mb-[10px] text-[#F5A623] text-[13px] font-extrabold tracking-[0.12em] uppercase before:content-[''] before:w-[38px] before:h-[3px] before:bg-[#F5A623]">
              {t("quote.eyebrow")}
            </span>

            <h2 className="m-0 mb-[14px] text-white font-['Roboto_Condensed',system-ui,sans-serif] text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] uppercase">
              {t("quote.title")}
            </h2>

            <p className="text-white/82 leading-[1.75] max-w-[500px]">
              {t("quote.lead")}
            </p>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-white/96 rounded-[8px] p-[24px] sm:p-[30px] shadow-[0_18px_50px_rgba(0,0,0,0.2)] text-[#0A2342]"
          >
            <h2 className="mb-[8px] text-[22px] font-extrabold">
              {t("quote.form.title")}
            </h2>

            <p className="mb-[20px] text-[#4A5568] text-[13px]">
              {t("quote.form.required")}
            </p>

            <form
              onSubmit={sendEmail}
              className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]"
            >
              {/* Name */}
              <div className="grid gap-[7px]">
                <label>{t("quote.form.name")}</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full min-h-[46px] border border-[#E2E8F0] rounded-[6px] px-[13px]"
                />
              </div>

              {/* Company */}
              <div className="grid gap-[7px]">
                <label>{t("quote.form.company")}</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Acme Corp"
                  className="w-full min-h-[46px] border border-[#E2E8F0] rounded-[6px] px-[13px]"
                />
              </div>

              {/* Email */}
              <div className="grid gap-[7px]">
                <label>{t("quote.form.email")}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@company.com"
                  required
                  className="w-full min-h-[46px] border border-[#E2E8F0] rounded-[6px] px-[13px]"
                />
              </div>

              {/* Phone */}
              <div className="grid gap-[7px]">
                <label>{t("quote.form.phone")}</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+66 81 234 5678"
                  required
                  className="w-full min-h-[46px] border border-[#E2E8F0] rounded-[6px] px-[13px]"
                />
              </div>

              {/* Service Type */}
              <div className="col-span-1 sm:col-span-2 grid gap-[7px]">
                <label>{t("quote.form.type")}</label>

                <div className="relative">
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    className="w-full min-h-[46px] border border-[#E2E8F0] rounded-[6px] px-[13px] appearance-none"
                  >
                    <option value="">{t("quote.select.type")}...</option>
                    <option value="ocean">
                      {t("services.ocean.title")}
                    </option>
                    <option value="air">{t("services.air.title")}</option>
                    <option value="customs">
                      {t("services.customs.title")}
                    </option>
                    <option value="domestic">
                      {t("services.domestic.title")}
                    </option>
                  </select>

                  <ChevronDown className="absolute top-[15px] right-[13px] w-[16px] h-[16px]" />
                </div>
              </div>

              {/* Message */}
              <div className="col-span-1 sm:col-span-2 grid gap-[7px]">
                <label>{t("quote.form.message")}</label>

                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full min-h-[118px] border border-[#E2E8F0] rounded-[6px] px-[13px] py-[11px]"
                />
              </div>

              {/* Submit */}
              <div className="col-span-1 sm:col-span-2 mt-[4px]">
                <button
                  type="submit"
                  className="inline-flex items-center gap-[8px] rounded-[8px] px-[22px] py-[12px] bg-[#F5A623] text-[#0A2342] font-extrabold"
                >
                  <Lock className="w-[16px] h-[16px]" />
                  <span>{t("quote.form.submit")}</span>
                </button>

                <p className="mt-[14px] text-[#4A5568] text-[12px]">
                  {t("quote.form.secure")}
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}