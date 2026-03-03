import { LogoMark } from './Logo';

export function Footer() {
  return (
    <footer className="bg-smoky-black py-16 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <LogoMark className="w-8 h-8" />
              <span className="font-satoshi font-bold text-xl tracking-tighter text-floral-white">EVOPRISE</span>
            </div>
            <p className="text-bone/45 text-sm">Websites that convert.</p>
          </div>

          <div className="flex flex-col gap-3">
            <a href="#contact" className="text-bone/45 hover:text-bone transition-colors text-sm w-fit">Get Preview</a>
            <a href="#contact" className="text-bone/45 hover:text-bone transition-colors text-sm w-fit">Contact</a>
          </div>

          <div className="md:text-right">
            <p className="text-bone/45 text-sm">© 2026 Evoprise. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
