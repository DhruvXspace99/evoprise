import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from './Button';

interface FormData {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  message: string;
  website?: string;
}

export function EnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await fetch('https://formspree.io/f/mvzbjpyy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        setIsSuccess(true);
      } else {
        const result = await response.json();
        setError(result.error || 'Something went wrong');
      }
    } catch (err) {
      setError('Failed to send request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-smoky-black py-20 px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-[12px] font-satoshi font-medium uppercase tracking-[0.1em] text-olive-drab mb-4 block">
            GET STARTED
          </span>
          <h2 className="text-3xl md:text-4xl font-satoshi font-semibold text-floral-white mb-6 max-w-md">
            Get a Free Website Preview for Your Business
          </h2>
          <p className="text-bone/60 text-base mb-10 leading-relaxed max-w-md">
            No cost. No commitment. We'll build you a custom preview in 48 hours so you can see exactly what your new site will look like — before you spend anything.
          </p>

          <ul className="space-y-4">
            {[
              "Free preview — no card required",
              "Delivered within 48 hours",
              "Tailored to your trade and location",
              "Direct communication, no agency runaround"
            ].map((point, idx) => (
              <li key={idx} className="flex items-center gap-3 text-bone/80">
                <CheckCircle2 size={20} className="text-olive-drab shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="bg-bone border border-smoky-black/10 rounded-[20px] p-8 md:p-10 shadow-2xl">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-olive-drab/10 text-olive-drab mb-6"
                  >
                    <CheckCircle2 size={32} />
                  </motion.div>
                  <h3 className="text-xl font-satoshi font-semibold text-smoky-black mb-2">Request sent!</h3>
                  <p className="text-smoky-black/60">We'll be in touch within 48 hours.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                >
                  {/* Honeypot */}
                  <input
                    type="text"
                    {...register('website')}
                    autoComplete="off"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="absolute -left-[9999px] w-1 h-1 opacity-0 pointer-events-none"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block text-[13px] font-satoshi font-medium text-smoky-black">Your Name</label>
                      <input
                        {...register('name', { required: 'Name is required' })}
                        placeholder="John Smith"
                        className={`w-full bg-smoky-black/5 border ${errors.name ? 'border-red-500/50' : 'border-smoky-black/10'} rounded-lg px-4 py-3 text-smoky-black placeholder:text-smoky-black/40 focus:border-olive-drab focus:ring-4 focus:ring-olive-drab/10 outline-none transition-all`}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[13px] font-satoshi font-medium text-smoky-black">Business Name</label>
                      <input
                        {...register('businessName', { required: 'Business name is required' })}
                        placeholder="e.g. Smith Plumbing LLC"
                        className={`w-full bg-smoky-black/5 border ${errors.businessName ? 'border-red-500/50' : 'border-smoky-black/10'} rounded-lg px-4 py-3 text-smoky-black placeholder:text-smoky-black/40 focus:border-olive-drab focus:ring-4 focus:ring-olive-drab/10 outline-none transition-all`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block text-[13px] font-satoshi font-medium text-smoky-black">Email Address</label>
                      <input
                        {...register('email', { 
                          required: 'Email is required',
                          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
                        })}
                        placeholder="john@smithplumbing.com"
                        className={`w-full bg-smoky-black/5 border ${errors.email ? 'border-red-500/50' : 'border-smoky-black/10'} rounded-lg px-4 py-3 text-smoky-black placeholder:text-smoky-black/40 focus:border-olive-drab focus:ring-4 focus:ring-olive-drab/10 outline-none transition-all`}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[13px] font-satoshi font-medium text-smoky-black">Phone Number</label>
                      <input
                        {...register('phone', { required: 'Phone is required' })}
                        placeholder="(555) 000-0000"
                        className={`w-full bg-smoky-black/5 border ${errors.phone ? 'border-red-500/50' : 'border-smoky-black/10'} rounded-lg px-4 py-3 text-smoky-black placeholder:text-smoky-black/40 focus:border-olive-drab focus:ring-4 focus:ring-olive-drab/10 outline-none transition-all`}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[13px] font-satoshi font-medium text-smoky-black">Tell us about your business</label>
                    <textarea
                      {...register('message', { required: 'Message is required' })}
                      rows={4}
                      placeholder="Your trade, location, current website situation..."
                      className={`w-full bg-smoky-black/5 border ${errors.message ? 'border-red-500/50' : 'border-smoky-black/10'} rounded-lg px-4 py-3 text-smoky-black placeholder:text-smoky-black/40 focus:border-olive-drab focus:ring-4 focus:ring-olive-drab/10 outline-none transition-all resize-none`}
                    />
                  </div>

                  {error && <p className="text-xs text-red-500">{error}</p>}

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full h-12 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send My Free Preview Request'}
                  </Button>

                  <p className="text-[13px] text-smoky-black/45 text-center">
                    We'll send your preview within 48 hours. No spam. Ever.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
