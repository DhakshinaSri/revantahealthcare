import HeroSection from "@/components/home-components/HeroSection";
import ServiceDivider from "@/components/home-components/ServiceDivider";
import Headquarters from "@/components/home-components/Headquarters";
import OurApproach from "@/components/home-components/OurApproach";
import AboutSection from "@/components/home-components/AboutSection";
import ServicesSection from "@/components/home-components/ServicesSection";
import WhyChoose from "@/components/home-components/WhyChoose";

export default function Home() {
  return (
    <div className="pt-20">
        <HeroSection />
        <ServiceDivider />
        <Headquarters />
        <OurApproach />
        <AboutSection />
        <ServicesSection />
        <WhyChoose />
    </div>
  );
}