import { motion } from 'motion/react';
import { Smartphone, Search, PhoneCall } from 'lucide-react';
import { Button } from './Button';

const pillars = [
  {
    icon: Smartphone,
    title: "Fast & Mobile-First",
    body: "Loads in under 2 seconds on any device. Google rewards speed. Your customers expect it."
  },
  {
    icon: Search,
    title: "Optimised for Local SEO",
    body: "Built with local signals, schema markup, and Google Business alignment so you appear when someone nearby searches your trade."
  },
  {
    icon: PhoneCall,
    title: "Built to Convert Calls",
    body: "Every layout decision — headline placement, CTA position, trust signals — is engineered to make a visitor pick up the phone."
  }
];

export function Pillars() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-olive-drab py-20 px-6 text-floral-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-satoshi font-semibold mb-4"
          >
            Built for Visibility. Designed for Trust.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-bone/80 max-w-md mx-auto"
          >
            Three things your website must do — and ours does all three.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -4, borderColor: 'rgba(255,251,244,0.35)' }}
              className="bg-floral-white/8 border border-floral-white/18 rounded-2xl p-8 transition-all duration-300"
            >
              <div className="w-8 h-0.5 bg-floral-white rounded-full mb-6" />
              <pillar.icon className="w-8 h-8 mb-4 text-floral-white" />
              <h3 className="text-xl font-satoshi font-semibold mb-3">{pillar.title}</h3>
              <p className="text-bone/90 text-sm leading-relaxed">{pillar.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="max-w-xl mx-auto bg-floral-white/6 border-l-4 border-floral-white rounded-xl p-8 mb-12"
        >
          <span className="text-[12px] font-satoshi font-medium uppercase tracking-widest text-floral-white/60 mb-2 block">
            DIGITAL SOCIAL PROOF
          </span>
          <p className="text-floral-white text-base leading-relaxed">
            The trust a potential customer feels when they find your business online and everything looks legitimate, professional, and active. In 2026, it is the difference between winning the job and losing it to whoever shows up on the first page.
          </p>
        </motion.div>

        <div className="text-center">
          <Button onClick={scrollToContact} className="bg-floral-white text-smoky-black">
            Get Free Website Preview
          </Button>
        </div>
      </div>
    </section>
  );
}
