import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Statistics from './components/Statistics/Statistics';
import AboutSection from './components/AboutSection/AboutSection';
import TeamSection from './components/TeamSection/TeamSection';
import EcosystemSection from './components/EcosystemSection/EcosystemSection';
import BrandsSection from './components/BrandsSection/BrandsSection';
import CompaniesSection from './components/CompaniesSection/CompaniesSection';
import PartnersSection from './components/PartnersSection/PartnersSection';
import EventsSection from './components/EventsSection/EventsSection';
import CTASection from './components/CTASection/CTASection';
import Footer from './components/Footer/Footer';
import CookieConsent from './components/common/CookieConsent';

const App = () => (
  <>
    <a className="skip-link" href="#main">
      İçeriğe geç
    </a>
    <Navbar />
    <main id="main">
      <Hero />
      <Statistics />
      <AboutSection />
      <TeamSection />
      <EcosystemSection />
      <BrandsSection />
      <CompaniesSection />
      <PartnersSection />
      <EventsSection />
      <CTASection />
    </main>
    <Footer />
    <CookieConsent />
  </>
);

export default App;
