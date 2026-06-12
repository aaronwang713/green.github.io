import { AboutSection } from "@/components/sections/about-section";
import { CoursesSection } from "@/components/sections/courses-section";
import { HeroSection } from "@/components/sections/hero-section";
import { JoinSection } from "@/components/sections/join-section";
import { TeachersSection } from "@/components/sections/teachers-section";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <CoursesSection />
        <TeachersSection />
        <JoinSection />
      </main>
    </>
  );
}
