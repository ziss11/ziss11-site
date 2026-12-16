import About from '@/components/ui/About';
import Contact from '@/components/ui/Contact';
import Experience from '@/components/ui/Experience';
import Footer from '@/components/ui/Footer';
import Hero from '@/components/ui/Hero';
import Motion from '@/components/ui/Motion';
import Nav from '@/components/ui/Nav';
import Projects from '@/components/ui/Projects';
import Skills from '@/components/ui/Skills';
import { getContact, getExperiences, getProjects } from '@/lib/content-db';
import './site.css';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [experiences, projects, contact] = await Promise.all([
    getExperiences(),
    getProjects(),
    getContact(),
  ]);

  return (
    <div className='site'>
      <a className='skip' href='#main'>
        Skip to content
      </a>
      <Motion />
      <Nav />
      <main id='main'>
        <Hero />
        <Projects projects={projects} />
        <Skills />
        <Experience experiences={experiences} />
        <About />
        <Contact contact={contact} />
      </main>
      <Footer />
    </div>
  );
}
