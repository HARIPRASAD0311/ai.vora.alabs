import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';

export const ApproachSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePhase, setActivePhase] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Listen',
      description: 'You show us how it works today, including the messy parts.',
      threshold: 0.05,
    },
    {
      number: '02',
      title: 'Design',
      description: 'We design the screens first, so you see it before it is built.',
      threshold: 0.32,
    },
    {
      number: '03',
      title: 'Build',
      description: 'Short cycles. You see tangible progress every week.',
      threshold: 0.58,
    },
    {
      number: '04',
      title: 'Launch',
      description: 'We go live, watch it in real use, and keep improving it.',
      threshold: 0.82,
    },
  ];

  // Scroll-driven progress across the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 55%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    let current = -1;
    for (let i = 0; i < steps.length; i++) {
      if (latest >= steps[i].threshold) {
        current = i;
      }
    }
    setActivePhase(current);
  });

  return (
    <section
      ref={sectionRef}
      className="relative py-28 sm:py-36 bg-[#05070e] overflow-hidden"
    >
      {/* Subtle background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-72 bg-teal-accent/[0.04] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row matching Reference Layout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-none">
            How we{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-accent via-cyan-300 to-sky-400">
              work.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            A clear plan, steady progress, and a dedicated team you can reach at every step.
          </p>
        </motion.div>

        {/* Horizontal Timeline Track + 4 Phases */}
        <div className="relative">
          {/* Desktop Horizontal Track Line (Base + Scroll-Driven Glow Line) */}
          <div className="hidden lg:block relative h-[2px] w-full bg-white/[0.1] mb-10">
            {/* Scroll-Driven Glowing Progress Line */}
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="absolute inset-y-0 left-0 right-0 origin-left bg-gradient-to-r from-teal-accent via-cyan-400 to-teal-accent shadow-[0_0_16px_rgba(0,245,212,0.85)]"
            />
          </div>

          {/* 4-Column Phases Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative">
            {steps.map((step, index) => {
              const isReached = activePhase >= index;
              const isCurrent = activePhase === index;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Desktop Node Dot sitting directly on the Horizontal Line */}
                  <div
                    className={`hidden lg:flex items-center justify-center absolute -top-[47px] left-0 w-3.5 h-3.5 rounded-full border-2 transition-all duration-500 ${
                      isReached
                        ? 'border-teal-accent bg-[#05070e] shadow-[0_0_14px_#00f5d4] scale-110'
                        : 'border-white/30 bg-[#05070e]'
                    }`}
                  >
                    {isCurrent && (
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-accent animate-pulse" />
                    )}
                  </div>

                  {/* Mobile/Tablet Node Indicator */}
                  <div className="flex lg:hidden items-center gap-3 mb-4">
                    <div
                      className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                        isReached
                          ? 'border-teal-accent bg-[#05070e] shadow-[0_0_12px_#00f5d4]'
                          : 'border-white/30 bg-[#05070e]'
                      }`}
                    />
                    <div
                      className={`h-[2px] flex-1 transition-all duration-500 ${
                        isReached
                          ? 'bg-gradient-to-r from-teal-accent to-cyan-400/30 shadow-[0_0_10px_rgba(0,245,212,0.5)]'
                          : 'bg-white/10'
                      }`}
                    />
                  </div>

                  {/* Phase Number */}
                  <span
                    className={`block font-mono text-xs font-semibold tracking-wider mb-3 transition-colors duration-300 ${
                      isReached ? 'text-teal-accent' : 'text-slate-500'
                    }`}
                  >
                    {step.number}
                  </span>

                  {/* Phase Title */}
                  <h3
                    className={`text-2xl sm:text-3xl font-bold font-display mb-3 tracking-tight transition-colors duration-300 ${
                      isReached ? 'text-white' : 'text-slate-300'
                    }`}
                  >
                    {step.title}
                  </h3>

                  {/* Phase Description */}
                  <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
