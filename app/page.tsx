import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import FounderNote from './components/FounderNote';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Portfolio />
        <About />
        <FounderNote />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
