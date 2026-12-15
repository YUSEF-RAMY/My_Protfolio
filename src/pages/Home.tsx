import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import Projects from '../components/sections/Projects';
import Certificates from '../components/sections/Certificates';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <main>
      <Hero />
      <Services />
      <Skills />
      <Experience />
      <Projects />
      <Certificates />
      <Contact />
    </main>
  );
};

export default Home;
