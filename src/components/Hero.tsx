import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Button } from './Button';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 hero-glow overflow-hidden">
      {/* Galaxy Starfield */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: Math.random() * 0.5 + 0.2, scale: Math.random() * 0.5 + 0.5 }}
              animate={{ 
                opacity: [0.2, 0.8, 0.2],
                scale: [0.5, 1.2, 0.5],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 5
              }}
              className="absolute bg-floral-white rounded-full"
              style={{
                width: Math.random() * 2 + 1 + 'px',
                height: Math.random() * 2 + 1 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                boxShadow: '0 0 8px rgba(255, 251, 244, 0.8)',
              }}
            />
          ))}
        </div>
        
        {/* Galaxy Glows */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-olive-drab/10 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-bone/5 blur-[100px] rounded-full mix-blend-screen animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl mx-auto"
      >
        <motion.span variants={item} className="text-[12px] font-satoshi font-medium uppercase tracking-[0.1em] text-olive-drab mb-6 block">
          FOR SERVICE BUSINESSES
        </motion.span>
        
        <motion.h1 variants={item} className="text-4xl md:text-6xl lg:text-[64px] font-satoshi font-bold text-floral-white leading-[1.05] tracking-tight mb-8 max-w-3xl mx-auto">
          Your Next Customer Is Already Searching. Are They Finding You?
        </motion.h1>
        
        <motion.p variants={item} className="text-lg md:text-xl text-bone max-w-xl mx-auto mb-10 leading-relaxed opacity-90">
          We build fast, trust-first websites for home service businesses that want more calls — not just a better design.
        </motion.p>
        
        <motion.div variants={item}>
          <Button onClick={scrollToContact} className="mb-8">
            Get Free Website Preview
          </Button>
        </motion.div>
        
        <motion.div variants={item} className="flex items-center justify-center gap-4 text-[13px] text-bone/45">
          <span>7-day delivery</span>
          <span className="w-1 h-1 rounded-full bg-bone/20" />
          <span>Free preview first</span>
          <span className="w-1 h-1 rounded-full bg-bone/20" />
          <span>Direct communication</span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 8 }}
        transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-bone/45"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
}
