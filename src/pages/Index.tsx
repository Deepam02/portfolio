import { WorkstationHero } from "@/components/WorkstationHero";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <WorkstationHero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <OpenSourceSection />
      <CertificationsSection />
      <ContactSection />
    </div>
  );
};

export default Index;
