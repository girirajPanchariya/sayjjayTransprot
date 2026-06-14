import React from "react";

export default function ServicesSection() {
  const services = [
    {
      title: "Ocean Freight",
      image: new URL("../assets/image1.png", import.meta.url).href,
    },
    {
      title: "Air Freight",
      image: new URL("../assets/image2.png", import.meta.url).href,
    },
    {
      title: "Customs",
      image: new URL("../assets/image3.png", import.meta.url).href,
    },
    {
      title: "Cargo",
      image: new URL("../assets/image4.png", import.meta.url).href,
    },
    {
      title: "End-to-End",
      image: new URL("../assets/image5.png", import.meta.url).href,
    },
    {
      title: "PLUS",
      image: new URL("../assets/image6.png", import.meta.url).href,
    },
  ];

  return (
    <section className="py-16 bg-[#EEF4FB]">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-[3px] bg-[#D4AF37]"></div>

            <span className="uppercase text-sm font-bold text-[#D4AF37] tracking-[4px]">
              Our Services
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A2342] uppercase">
            OUR SERVICES
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl shadow-xl group cursor-pointer"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-56 object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-500"></div>

              {/* Title */}
              <div className="absolute bottom-5 left-0 right-0 text-center">
                <h3 className="text-white text-xl md:text-2xl font-bold drop-shadow-lg">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}