import dynamic from "next/dynamic";

import Navbar from "./components/navbar";
import HeroSection from "./components/herosection";
import IndustrySection from "./components/IndustrySection";
import FAQs from "./components/FAQs";
import AboutSection from "./components/AboutSection";
import History from "./components/History";
import OurClients from "./components/OurClients";
import TestimonialsSection from "./components/TestimonialsSection";
import RequestInfoSection from "./components/RequestInfoSection";
import Footer from "./components/Footer";
import { FaQ } from "react-icons/fa6";
import FAQSection from "./components/FAQs";

// Dynamic import for AboutSection, disabling SSR

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <IndustrySection />
      <FAQs/>
      {/* <AboutSection /> 
      <History />
      <OurClients />
      <TestimonialsSection />
      <RequestInfoSection /> */}
      {/* <Footer /> */}
    </>
  );
}
