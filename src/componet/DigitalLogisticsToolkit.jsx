import React from "react";
import {
  Ship,
  Package,
  Landmark,
  FileText,
  Search,
  ArrowUpRight,
} from "lucide-react";

const tools = [
  {
    title: "Live Vessel Tracker",
    link: "https://www.marinetraffic.com",
    icon: Ship,
  },
  {
    title: "Container Search",
    link: "https://bkpiservice.port.co.th/ContainerSearchPage",
    icon: Package,
  },
  {
    title: "Exchange Rates",
    link: "https://www.bot.or.th/en/statistics/exchange-rate.html",
    icon: Landmark,
  },
  {
    title: "Customs Tax Receipt",
    link: "https://e-tracking.customs.go.th/ERV/ERVQ1020",
    icon: FileText,
  },
  {
    title: "H.S. Code Finder",
    link: "http://itd.customs.go.th",
    icon: Search,
  },
];

export default function DigitalLogisticsToolkit() {
  return (
    <section className="relative py-24 px-6 overflow-hidden bg-[#07101f]">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#f5b335]/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full border border-[#f5b335]/30 text-[#f5b335] text-sm uppercase tracking-[3px]">
            Logistics Resources
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-white">
            Digital Logistics Toolkit
          </h2>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Access industry-leading tools for vessel tracking, customs,
            container search, exchange rates and logistics management.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool, index) => {
            const Icon = tool.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-3 hover:border-[#f5b335]/40 hover:shadow-[0_0_40px_rgba(245,179,53,0.15)]"
              >
                {/* Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#f5b335]/10 via-transparent to-transparent" />

                {/* Icon */}
                <div className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center bg-[#f5b335]/10 border border-[#f5b335]/20 text-[#f5b335] mb-6">
                  <Icon size={32} />
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-white text-xl font-semibold mb-3">
                  {tool.title}
                </h3>

                <p className="relative z-10 text-gray-400 text-sm mb-8">
                  Quick access to professional logistics and freight tools.
                </p>

                {/* Button */}
                <a
                  href={tool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#f5b335] text-black font-semibold transition-all duration-300 hover:bg-[#ffca5c]"
                >
                  Access Tool
                  <ArrowUpRight size={18} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}