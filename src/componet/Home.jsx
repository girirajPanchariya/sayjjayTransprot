import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import HomeHero from "./HomeHero";
import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import IndustriesSection from "./IndustriesSection";
import UserRevieSection from "./UserRevieSection";
import LogisticsProcess from "./LogisticsProcess";
import CoverageMap from "./CoverageMap";
import Fqa from "./Fqa";
import FreightQuote from "./FreightQuote";
import ScrollReveal from "./ScrollReveal";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import { LanguageProvider } from "../context/LanguageContext";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./LoadingScreen";
import DigitalLogisticsToolkit from "./DigitalLogisticsToolkit";

const Home = () => {

    const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
<>
 <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>

      {!loading && (
    <div className=" overflow-x-hidden px-0 ">
      <LanguageProvider>
      <Navbar />

      {/* <ScrollReveal direction="up"> */}
        <HomeHero />
      {/* </ScrollReveal> */}

      {/* <ScrollReveal direction="left"> */}
        <AboutSection />
      {/* </ScrollReveal> */}

      {/* <ScrollReveal direction="right"> */}
        <ServicesSection />
      {/* </ScrollReveal> */}

      {/* <ScrollReveal direction="up"> */}
        <IndustriesSection />
      {/* </ScrollReveal> */}

      {/* <ScrollReveal direction="left"> */}
        <LogisticsProcess />
      {/* </ScrollReveal> */}

    {/* <ScrollReveal direction="left"> */}
        <DigitalLogisticsToolkit />
      {/* </ScrollReveal> */}

      {/* <ScrollReveal direction="right"> */}
        <UserRevieSection />
      {/* </ScrollReveal> */}

      {/* <ScrollReveal direction="up"> */}
        <CoverageMap />
      {/* </ScrollReveal> */}

      {/* <ScrollReveal direction="left"> */}
        <Fqa />
      {/* </ScrollReveal> */}

      {/* <ScrollReveal direction="up" duration={1.2}> */}
        <FreightQuote />
      {/* </ScrollReveal> */}
      
{/* <ScrollReveal direction="down" duration={1.2}> */}
        <ContactSection/>
      {/* </ScrollReveal> */}

      {/* <ScrollReveal direction="down" duration={1.2}> */}
        <Footer/>
      {/* </ScrollReveal> */}
</LanguageProvider>
      
    </div>
       ) }

    </>
  );
};

export default Home;