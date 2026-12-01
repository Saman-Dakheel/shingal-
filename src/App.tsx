import { AboutAndFundingSection } from './components/AboutAndFundingSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ReferralSection } from './components/ReferralSection';

export default function App() {
  const scrollToReferral = () => {
    const el = document.getElementById('referral');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EE] text-[#2A1508]">
      <Navbar onNavigateReferral={scrollToReferral} />
      <main className="flex-1">
        <HeroSection onStartReferral={scrollToReferral} />
        <AboutAndFundingSection />
        <ReferralSection />
      </main>
      <Footer />
    </div>
  );
}
