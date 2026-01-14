import Hero from './components/Hero';
import LogoCarousel from './components/LogoCarousel';
import WhatIsLobster from './components/WhatIsLobster';
import Testimonials from './components/Testimonials';
import Industries from './components/Industries';
import UseCases from './components/UseCases';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <LogoCarousel />
      <WhatIsLobster />
      <Testimonials />
      <Industries />
      <UseCases />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
