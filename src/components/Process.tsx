import { motion } from 'motion/react';
import { MessageSquare, Eye, CheckCircle, Rocket, Clock, MessageCircle, Key } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: "You Send Us Your Details",
    body: "Tell us your trade, location, and what you need. Takes 5 minutes."
  },
  {
    icon: Eye,
    title: "We Build Your Preview",
    body: "Within 48 hours you get a custom preview of your new site."
  },
  {
    icon: CheckCircle,
    title: "You Approve the Direction",
    body: "One round of revisions included. You have full control."
  },
  {
    icon: Rocket,
    title: "Live in 7 Days",
    body: "Your site goes live. We handle the launch, test everything, and make sure it's running perfectly from day one."
  }
];

const differentiators = [
  {
    icon: Clock,
    headline: "Long-Term Availability",
    body: "We don't disappear after launch. We're available when you need changes, additions, or help — no retainer required."
  },
  {
    icon: MessageCircle,
    headline: "Direct Communication",
    body: "No account managers. No ticketing systems. You message us directly and get a real response."
  },
  {
    icon: Key,
    headline: "You Own Everything",
    body: "Your domain, your hosting, your code. If you ever leave, you take it all with you. No lock-in."
  }
];

export function Process() {
  return (
    <section className="bg-smoky-black pt-20 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Part A: Timeline */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <span className="text-[12px] font-satoshi font-medium uppercase tracking-[0.1em] text-olive-drab mb-4 block">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl md:text-4xl font-satoshi font-semibold text-floral-white mb-4">
              From First Message to Live Site in 7 Days
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Dashed line for desktop */}
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-px border-t border-dashed border-white/10 -z-0" />
            
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative z-10 text-center"
              >
                <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-[rgba(5,101,73,0.15)] border border-[rgba(5,101,73,0.4)] mb-6">
                  <step.icon className="w-6 h-6 text-[#056549]" strokeWidth={1.5} />
                  <span className="absolute -top-2 -right-2 text-4xl font-satoshi font-bold text-olive-drab/5 select-none">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-lg font-satoshi font-semibold text-floral-white mb-3">{step.title}</h3>
                <p className="text-bone/60 text-sm leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part B: Why Us */}
        <div className="pt-16 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {differentiators.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="pt-6 border-t border-white/10"
              >
                <item.icon className="w-6 h-6 text-olive-drab mb-4" />
                <h4 className="text-base font-satoshi font-semibold text-floral-white mb-2">{item.headline}</h4>
                <p className="text-bone/60 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
