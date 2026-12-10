import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/sections/AboutSection";
import { AchievementsSection } from "@/sections/AchievementsSection";
import { CertificatesSection } from "@/sections/CertificatesSection";
import { CompetitiveProgrammingSection } from "@/sections/CompetitiveProgrammingSection";
import { ContactSection } from "@/sections/ContactSection";
import { DoorExperienceSection } from "@/sections/DoorExperienceSection";
import { EducationSection } from "@/sections/EducationSection";
import { Footer } from "@/sections/Footer";
import { HeroSection } from "@/sections/HeroSection";
import { JourneySection } from "@/sections/JourneySection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { SkillsSection } from "@/sections/SkillsSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <DoorExperienceSection />
        <AboutSection />
        <SkillsSection />
        <JourneySection />
        <CompetitiveProgrammingSection />
        <ProjectsSection />
        <CertificatesSection />
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
