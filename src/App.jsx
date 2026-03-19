import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Tips from './components/Tips';
import Doctor from './components/Doctor';
import Schedule from './components/Schedule';
import Footer from './components/Footer';

function App() {

  // ✅ Smooth scroll + offset fix
  useEffect(() => {
    const handleClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;

      const id = target.getAttribute('href').slice(1);
      const section = document.getElementById(id);
      if (!section) return;

      e.preventDefault();

      const yOffset = -80; // navbar height
      const y =
        section.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;

      window.scrollTo({ top: y, behavior: 'smooth' });
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <>
      <Navbar />

      <section>
        <Hero />
      </section>

      <section id="about">
        <Tips />
      </section>

      <section id="doctor">
        <Doctor />
      </section>

      <section id="schedule">
        <Schedule />
      </section>

      <section id="services">
        <Services />
      </section>

      <Footer />
    </>
  );
}

export default App;