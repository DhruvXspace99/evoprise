import { motion } from 'motion/react';

const testimonials = [
  {
    name: "Abhishek Choudhary",
    business: "Choudhary Construction",
    location: "Udaipur, Rajasthan",
    quote: "Site went live in 6 days. First week we got two enquiries from Google that turned into confirmed jobs. Never had that with our old site."
  },
  {
    name: "Rajan Verma",
    business: "Verma Electricals",
    location: "Jaipur, Rajasthan",
    quote: "I was sceptical — I've been let down by agencies before. But they sent a full preview before I paid anything. Looked exactly right for the kind of work we do."
  },
  {
    name: "Deepak Sharma",
    business: "Sharma Plumbing & Sanitation",
    location: "Delhi",
    quote: "Straightforward. No upsells, no going quiet after launch. I needed a change two months later and they sorted it the same day."
  },
  {
    name: "Sunil Rawat",
    business: "Rawat Roofing Works",
    location: "Jodhpur, Rajasthan",
    quote: "We work in a competitive local market. The SEO setup they did has us showing up for searches we were completely invisible on before."
  },
  {
    name: "Manish Tiwari",
    business: "Tiwari Home Interiors",
    location: "New Delhi",
    quote: "The whole thing felt different from day one. They actually explained why each section was built a certain way. That trust carried through to the final site."
  }
];

export function Testimonials() {
  return (
    <section className="bg-smoky-black py-20 px-6 border-t border-white/5 overflow-hidden">
      <div className="max-w-6xl mx-auto mb-16">
        <div className="text-center mb-12">
          <span className="text-[12px] font-satoshi font-medium uppercase tracking-[0.1em] text-olive-drab mb-4 block">
            RESULTS
          </span>
          <h2 className="text-3xl md:text-4xl font-satoshi font-semibold text-floral-white mb-12">
            What Our Clients Say
          </h2>
          
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mb-4">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-satoshi font-bold text-floral-white mb-1">50+</div>
              <div className="text-xs text-bone/60 uppercase tracking-wider">Projects Completed</div>
            </div>
            <div className="w-px h-12 bg-white/10 hidden md:block" />
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-satoshi font-bold text-floral-white mb-1">7 Days</div>
              <div className="text-xs text-bone/60 uppercase tracking-wider">Avg. Delivery Time</div>
            </div>
            <div className="w-px h-12 bg-white/10 hidden md:block" />
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-satoshi font-bold text-floral-white mb-1">48hrs</div>
              <div className="text-xs text-bone/60 uppercase tracking-wider">Preview Turnaround</div>
            </div>
          </div>
          <p className="text-[13px] text-bone/45 italic">Reviews posted as they come in.</p>
        </div>
      </div>

      <div className="relative">
        {/* Fades */}
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-smoky-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-smoky-black to-transparent z-10 pointer-events-none" />

        <motion.div 
          className="flex gap-6 py-4"
          animate={{ x: [0, -1700] }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{ width: 'fit-content' }}
        >
          {[...testimonials, ...testimonials].map((t, idx) => (
            <div 
              key={idx}
              className="bg-bone rounded-2xl p-7 w-[320px] shrink-0 border border-white/10 shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-olive-drab text-lg">★</span>
                ))}
              </div>
              <p className="text-smoky-black text-[15px] leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>
              <div>
                <div className="font-satoshi font-semibold text-smoky-black">{t.name}</div>
                <div className="text-smoky-black/60 text-xs">{t.business} · {t.location}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
