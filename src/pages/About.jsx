import MainSection from "@/components/about-components/MainSection";
import MainSection2 from "@/components/about-components/MainSection2";
import TeamSection from "@/components/about-components/TeamSection";
import VisionMission from "@/components/about-components/VisionMission";
import QualityPolicy from "@/components/about-components/QualityPolicy";
import EndCard from "@/components/about-components/EndCard";

export default function About() {
  return (
    <div className="pt-20">
      <MainSection />
      <MainSection2 />
      <TeamSection />
      <VisionMission />
      <QualityPolicy />
      <EndCard />
    </div>
  );
}