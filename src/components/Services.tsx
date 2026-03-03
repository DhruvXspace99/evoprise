import { motion } from 'motion/react';
import { Cpu, Target, Shield, CheckCircle2 } from 'lucide-react';
import { Button } from './Button';

const services = [
  {
    tag: "MOST POPULAR",
    icon: Cpu,
    title: "AI-Native Websites",
    body: "Modern websites built with AI-assisted design and development — faster to build, smarter in structure, and ahead of how search engines rank in 2026.",
    features: [
      "Built and delivered in 7 days",
      "Mobile-first, Lighthouse 90+ performance",
      "Local SEO foundations included",
      "You own the code and domain"
    ],
    popular: true
  },
  {
    tag: "FOR OUTREACH & ADS",
    icon: Target,
    title: "CTA Landing Pages",
    body: "Single-focus pages with one job — turn a visitor into a call or a lead. Built for Google Ads, cold outreach campaigns, and seasonal promotions.",
    features: [
      "One clear conversion goal per page",
      "Fast turnaround, 3–5 days",
      "A/B ready structure",
      "Direct response copywriting included"
    ]
  },
  {
    tag: "HANDS-OFF OPTION",
    icon: Shield,
    title: "Build, Host & Maintain",
    body: "Everything handled end to end. We build it, host it, keep it running, and stay available when you need updates. One monthly cost, zero technical headaches.",
    features: [
      "Full website build included",
      "Managed hosting on fast infrastructure",
      "Monthly updates and edits",
      "Long-term support, no ticket systems"
    ]
  }
];

export function Services() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-smoky-black py-20 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[12px] font-satoshi font-medium uppercase tracking-[0.1em] text-olive-drab mb-4 block">
            WHAT WE BUILD
          </span>
          <h2 className="text-3xl md:text-4xl font-satoshi font-semibold text-floral-white mb-4">
            Three Ways We Work With You
          </h2>
          <p className="text-bone/60 max-w-md mx-auto">
            Pick the engagement that fits where your business is right now.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6, boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }}
              className={`relative bg-bone rounded-[20px] p-8 transition-all duration-300 ${
                service.popular ? 'border-t-[3px] border-olive-drab' : 'border border-smoky-black/10'
              }`}
            >
              <div className="flex flex-col h-full">
                <div className="mb-6">
                  <span className={`inline-block text-[11px] font-satoshi font-medium uppercase px-3 py-1 rounded-full mb-4 ${
                    service.popular ? 'bg-olive-drab text-floral-white' : 'bg-smoky-black/10 text-smoky-black'
                  }`}>
                    {service.tag}
                  </span>
                  <service.icon className="w-8 h-8 text-smoky-black mb-4" />
                  <h3 className="text-xl font-satoshi font-semibold text-smoky-black mb-3">{service.title}</h3>
                  <p className="text-smoky-black/70 text-sm leading-relaxed mb-6">{service.body}</p>
                </div>

                <ul className="space-y-3 mt-auto">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-smoky-black">
                      <CheckCircle2 size={16} className="text-olive-drab mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button onClick={scrollToContact}>
            Get Free Website Preview
          </Button>
        </div>
      </div>
    </section>
  );
}
