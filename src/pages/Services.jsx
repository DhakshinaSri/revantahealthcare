import ServicesSection from "@/components/service-components/ServicesList";
import ServicesHero from "@/components/service-components/servicehero";
import ServiceDivider from "@/components/service-components/ServiceDivider";
import WhyChooseSection from "@/components/service-components/WhyChooseSection";

export default function Services() {
  return (
    <div className="pt-20">
      <ServicesHero />
      <ServiceDivider />
      <ServicesSection  />
      <WhyChooseSection />
    </div>
  );
}