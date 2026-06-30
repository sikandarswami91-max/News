import React, { useState } from "react";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setIsSubscribed(true);
    setEmail("");
  };

  return (
    <section id="newsletter-section" className="py-12">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-red-600 via-red-700 to-red-900 p-8 md:p-12 shadow-xl shadow-red-600/10">
        {/* Soft geometric glows background */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-3xl" />

        <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-8 items-center z-10">
          {/* Headline */}
          <div className="lg:col-span-3 text-white">
            <span className="text-xs font-bold uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
              Newsletter
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mt-4 mb-2">
              Be the First to Know
            </h2>
            <p className="text-red-100 text-sm md:text-base max-w-lg">
              Subscribe to our morning briefs to receive the world's most critical headlines directly in your inbox. No spam. Unsubscribe anytime.
            </p>
          </div>

          {/* Form Card (Glassmorphism UI) */}
          <div className="lg:col-span-2">
            <div className="p-6 rounded-2xl bg-white/10 dark:bg-black/20 backdrop-blur-xl border border-white/20 shadow-lg">
              <AnimatePresence mode="wait">
                {!isSubscribed ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label htmlFor="newsletter-email" className="block text-xs font-semibold text-white/90 uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          id="newsletter-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setError("");
                          }}
                          placeholder="you@example.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/20 bg-white/10 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white text-white placeholder-red-100 text-sm transition-all"
                        />
                        <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-red-200" />
                      </div>
                      {error && (
                        <p className="text-xs text-amber-300 font-medium mt-1.5 flex items-center gap-1">
                          {error}
                        </p>
                      )}
                    </div>

                    <button
                      id="newsletter-submit"
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white text-red-700 font-bold text-sm hover:bg-neutral-50 active:scale-98 transition-all shadow-md cursor-pointer"
                    >
                      <span>Subscribe Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 text-white space-y-3"
                  >
                    <div className="inline-flex p-3 rounded-full bg-white/20">
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold">Subscription Confirmed!</h3>
                    <p className="text-xs text-red-100">
                      You're all set! Check your inbox soon for your first custom news brief.
                    </p>
                    <button
                      onClick={() => setIsSubscribed(false)}
                      className="text-xs text-white underline hover:text-red-200 mt-4 cursor-pointer"
                    >
                      Subscribe another email
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
