import Hero from '../components/home/Hero';
import Impact from '../components/home/Impact';
import LogoBar from '../components/home/LogoBar';
import LookingFor from '../components/home/LookingFor';
import Projects from '../components/home/Projects';
import Experience from '../components/home/Experience';
import UkFit from '../components/home/UkFit';
import Qualifications from '../components/home/Qualifications';
import Testimonials from '../components/home/Testimonials';
import About from '../components/home/About';
import BusinessIdeas from '../components/home/BusinessIdeas';
import Contact from '../components/home/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoBar />
      <Impact />
      <LookingFor />
      <Projects />
      <Experience />
      <UkFit />
      <Qualifications />
      <Testimonials />
      <About />
      <BusinessIdeas />
      <Contact />
    </>
  );
}
