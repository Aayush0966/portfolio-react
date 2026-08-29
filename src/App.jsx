import { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import AboutMe from './components/aboutSection/AboutMe';
import SkillsSection from './components/Skills/Skills';
import PortfolioSection from './components/portfolioSection/PortfolioSection';
import CertificatesSection from './components/certificateSection/CertificateSection';
import ContactMe from './components/ContactSection/ContactMe';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const [introRunning, setIntroRunning] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIntroRunning(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <div className={introRunning ? 'intro-running' : ''}>
        {/* Cinematic letterbox bars — part like curtains on load */}
        <div className="letterbox top" aria-hidden="true" />
        <div className="letterbox bottom" aria-hidden="true" />

        <Header />

        <main>
          <HeroSection />
          <AboutMe />
          <SkillsSection />
          <PortfolioSection />
          <CertificatesSection />
          <ContactMe />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
