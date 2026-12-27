import { Navbar } from './components/Navbar';
import { HeroAndAbout } from './components/HeroAndAbout';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { WorkAndTestimonials } from './components/WorkAndTestimonials';
import { ContactAndFooter } from './components/ContactAndFooter';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950">
      <Navbar />
      <main className="flex-1">
        <HeroAndAbout />
        <CapabilitiesSection />
        <WorkAndTestimonials />
        <ContactAndFooter />
      </main>
    </div>
  );
}

export default App;
