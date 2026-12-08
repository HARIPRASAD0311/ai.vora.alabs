import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../../data/testimonials';
import { SectionHeading } from '../common/SectionHeading';
import { Quote, Star, CheckCircle2, MapPin, Award } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const client = TESTIMONIALS[0];
  const rating = client?.rating ?? 4;

  return (
    <section
      id="client-experience"
      className="relative py-24 sm:py-32 bg-[#05070e] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-accent/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-accent/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            badge="Client Experience"
            title="Our First Client Story"
            className="mb-14 sm:mb-16 text-center"
          />
        </motion.div>

        {/* Featured Single Client Review Card */}
        {client && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto"
          >
            <div className="group relative p-8 sm:p-10 rounded-3xl bg-[#09101f]/90 border border-white/[0.09] hover:border-teal-accent/40 transition-all duration-500 backdrop-blur-md shadow-[0_20px_60px_-20px_rgba(0,245,212,0.16)]">
              {/* Top Row: 4/5 Star Rating, 1st Client Badge & Quote Icon */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-300">
                    {rating}.0 / 5.0
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-accent/10 border border-teal-accent/35 text-[11px] font-mono font-semibold text-teal-accent">
                    <Award className="w-3.5 h-3.5" />
                    1st Client
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-teal-accent/10 border border-teal-accent/25 flex items-center justify-center text-teal-accent shadow-inner">
                    <Quote className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Service Scope Pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {['Website Development', 'WhatsApp Automation', 'Complete Digital Marketing'].map(
                  (service) => (
                    <span
                      key={service}
                      className="text-[11px] font-mono font-medium text-teal-accent/90 bg-teal-accent/[0.08] border border-teal-accent/20 px-3 py-1 rounded-full"
                    >
                      {service}
                    </span>
                  )
                )}
              </div>

              {/* Quote Text */}
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8">
                "{client.quote}"
              </p>

              {/* Client Info */}
              <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${
                      client.avatarColor || 'from-teal-accent to-cyan-500'
                    } p-[1px] shadow-glow-sm shrink-0`}
                  >
                    <div className="w-full h-full rounded-2xl bg-slate-950 flex items-center justify-center font-display font-bold text-sm text-white">
                      {client.avatarInitials || 'DC'}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-base font-bold text-white font-display">
                        {client.name}
                      </h4>
                      {client.verified && (
                        <span title="Verified Client">
                          <CheckCircle2 className="w-4 h-4 text-teal-accent shrink-0" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Owner, <span className="text-slate-200 font-medium">Dee's Cafe</span>
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-teal-accent" />
                  <span>Pondicherry</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
