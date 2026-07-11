import { SpeedInsights } from '@vercel/speed-insights/react';
import { Hero } from './components/Hero';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Experience } from './components/Experience';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="flex min-h-screen bg-background selection:bg-foreground selection:text-background">
      <MobileNav />
      <Sidebar />
      <main className="flex-1 lg:ml-72 pt-16 lg:pt-0 transition-all">
        <div className="max-w-6xl mx-auto p-4 md:p-8 lg:p-12 space-y-24 md:space-y-40">
          <section id="home">
            <Hero />
          </section>
          <section id="skills">
            <SkillsMatrix />
          </section>
          <section id="experience">
            <Experience />
          </section>
          <section id="projects">
            <FeaturedProjects />
          </section>
          <section id="contact">
            <Contact />
          </section>
          <Footer />
        </div>
      </main>
      <SpeedInsights />
    </div>
  );
}
