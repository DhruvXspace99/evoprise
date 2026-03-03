import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Pillars } from './components/Pillars';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { MidPageCTA } from './components/MidPageCTA';
import { FAQ } from './components/FAQ';
import { EnquiryForm } from './components/EnquiryForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <Services />
        <Process />
        <Testimonials />
        <MidPageCTA />
        <FAQ />
        <EnquiryForm />
      </main>
      <Footer />
    </div>
  );
}
