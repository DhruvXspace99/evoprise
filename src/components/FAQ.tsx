import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X } from 'lucide-react';

const faqs = [
  {
    question: "What do you actually deliver?",
    answer: "We build you a complete, live website — fast-loading, mobile-first, and optimised for local search. You get the design, the code, and the hosting setup. Everything is yours."
  },
  {
    question: "How does the free preview work?",
    answer: "You fill in the form with your business details. Within 48 hours we send you a custom mockup of what your new site would look like — tailored to your trade and location. No cost, no commitment."
  },
  {
    question: "How long does the full build take?",
    answer: "Seven days from approval to live site. We've built the process to be fast without cutting corners. You'll get one round of revisions before we launch."
  },
  {
    question: "Do I own the website after it's built?",
    answer: "Yes — completely. Your domain, your hosting account, your code. If you ever decide to leave, you take everything with you. No lock-in, no ransom."
  },
  {
    question: "What if I need changes after launch?",
    answer: "If you're on our Build, Host & Maintain plan, changes are included. If you had a one-time build, we offer affordable update packages. Either way, we're available — not a ticket system."
  },
  {
    question: "Do I need to know anything technical?",
    answer: "Nothing. You tell us about your business. We handle everything else — design, development, hosting, launch. You just approve the direction and go live."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-smoky-black py-20 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <span className="inline-block bg-olive-drab/12 border border-olive-drab rounded-full px-3.5 py-1.5 text-[12px] font-satoshi font-medium uppercase tracking-wider text-olive-drab mb-6">
            FAQ'S
          </span>
          <h2 className="text-6xl md:text-[72px] font-satoshi font-bold text-floral-white leading-none mb-6">
            Answers
          </h2>
          <p className="text-bone/60 max-w-[340px] leading-relaxed">
            Find answers to common questions about our process, services, and what to expect.
          </p>
        </div>

        <div className="space-y-0">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-white/10">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full py-6 flex items-center justify-between text-left group"
              >
                <span className="text-base font-satoshi font-semibold text-floral-white group-hover:text-bone transition-colors">
                  {faq.question}
                </span>
                <span className="text-bone/45 group-hover:text-bone transition-colors">
                  {openIndex === idx ? <X size={20} /> : <Plus size={20} />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-[15px] text-bone/60 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
