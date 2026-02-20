import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Properties from './components/Properties';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Set page title dynamically
    document.title = 'UrbanNest Realty | Find Your Dream Home with Confidence';
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 text-cream-300 overflow-x-hidden" style={{ backgroundColor: '#1C1108' }}>
      {/* Skip to main content for accessibility */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] bg-gold-500 text-navy-950 px-4 py-2 rounded-lg font-bold text-sm"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Properties />
        <WhyUs />
        <Testimonials />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
