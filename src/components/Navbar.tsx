import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LogoMark } from './Logo';
import { Button } from './Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-smoky-black/92 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LogoMark className="w-8 h-8" />
          <span className="font-satoshi font-bold text-xl tracking-tighter text-floral-white">EVOPRISE</span>
        </div>
        <Button onClick={scrollToContact} className="hidden sm:block">
          Get Free Website Preview
        </Button>
        <Button onClick={scrollToContact} className="sm:hidden px-4 py-2 text-xs">
          Get Preview
        </Button>
      </div>
    </nav>
  );
}
