import Hero from '../components/home/Hero';
import Intro from '../components/home/Intro';
import SolutionsSection from '../components/home/SolutionsSection';
import Process from '../components/home/Process';
import About from '../components/home/About';
import Contact from '../components/home/Contact';

export default function Home() {
  return (
    <>
      <section id="inicio"><Hero /></section>
      <Intro />
      <SolutionsSection />
      <Process />
      <About />
      <Contact />
    </>
  );
}