import { Hero } from './components/Hero';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Experience } from './components/Experience';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="flex min-h-screen bg-background selection:bg-foreground selection:text-background">
      <MobileNav />
      <Sidebar />
      <main className="flex-1 lg:ml-72 pt-16 lg:pt-0 transition-all">
        <div className="max-w-6xl mx-auto p-4 md:p-8 lg:p-12 space-y-24 md:space-y-40">
          <section id="home" className="scroll-mt-24 lg:scroll-mt-12">
            <Hero />
          </section>
          <section id="projects" className="scroll-mt-24 lg:scroll-mt-12">
            <FeaturedProjects />
          </section>
          <section id="skills" className="scroll-mt-24 lg:scroll-mt-12">
            <SkillsMatrix />
          </section>
          <section id="experience" className="scroll-mt-24 lg:scroll-mt-12">
            <Experience />
          </section>
          <section id="credentials" className="scroll-mt-24 lg:scroll-mt-12">
            <Credentials />
          </section>
          <section id="contact" className="scroll-mt-24 lg:scroll-mt-12">
            <Contact />
          </section>
          <Footer />
        </div>
      </main>
    </div>
  );
}
