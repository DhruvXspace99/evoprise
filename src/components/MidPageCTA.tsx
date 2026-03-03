import { motion } from 'motion/react';
import { Button } from './Button';

export function MidPageCTA() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 px-6 cta-glow overflow-hidden">
      <div className="absolute inset-0 noise-overlay opacity-[0.04]" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="relative flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-olive-drab" />
            <div className="absolute w-4 h-4 rounded-full bg-olive-drab/20 animate-ping" />
          </div>
          <span className="text-[13px] font-satoshi font-medium text-bone">Available For New Projects</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-[48px] font-satoshi font-bold text-floral-white leading-tight mb-6 max-w-2xl mx-auto"
        >
          Ready to turn your business into the one customers trust?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-bone max-w-lg mx-auto mb-10 opacity-90"
        >
          Get a free custom preview of your new site — built for your trade, your location, delivered in 48 hours.
        </motion.p>

        <Button onClick={scrollToContact}>
          Get Free Website Preview
        </Button>
      </div>
    </section>
  );
}
