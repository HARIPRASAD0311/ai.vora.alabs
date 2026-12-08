import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Button } from '../common/Button';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Code2,
  Smartphone,
  Bot,
  Workflow,
  BriefcaseBusiness,
  Cable,
  TrendingUp,
  Share2,
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenBookModal?: () => void;
}

interface PreviewSample {
  title: string;
  windowLabel: string;
  image: string;
  liveUrl?: string;
}

interface ShowcaseService {
  number: string;
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  techStack: string[];
  pills: string[];
  highlightNote: string;
  samples: PreviewSample[];
}

export const ServicesSection: React.FC<ServicesSectionProps> = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeSamples, setActiveSamples] = useState<Record<string, number>>({});

  const services: ShowcaseService[] = [
    {
      number: '01',
      id: 'web-dev',
      slug: 'web-development',
      title: 'Website Development',
      description:
        'Custom business websites, luxury brand showcases, and high-converting online stores engineered for speed.',
      icon: <Code2 className="w-4 h-4 text-teal-accent" />,
      techStack: ['React', 'Next.js', 'Tailwind CSS'],
      pills: ['Website design', 'E-commerce stores', 'Custom order & booking flows'],
      highlightNote:
        'Elite Interiors & Aureli Store launched with sub-second page loads and responsive mobile-first UX.',
      samples: [
        {
          title: 'Elite Interiors',
          windowLabel: 'Elite Interiors — Portfolio by AI VORA LABS',
          image: '/assets/projects/interior-design/preview.jpeg',
          liveUrl: 'https://elite-interiors-nine.vercel.app',
        },
        {
          title: 'Aureli E-Commerce',
          windowLabel: 'Aureli — Headless Storefront by AI VORA LABS',
          image: '/assets/projects/ecommerce/preview.jpeg',
          liveUrl: 'https://aureli-ecomerce.vercel.app',
        },
      ],
    },
    {
      number: '02',
      id: 'app-dev',
      slug: 'app-development',
      title: 'App Development',
      description:
        'Intuitive cross-platform iOS and Android applications built for fluid gestures and real-time sync.',
      icon: <Smartphone className="w-4 h-4 text-cyan-400" />,
      techStack: ['React Native', 'Expo', 'TypeScript'],
      pills: ['iOS & Android builds', 'Offline-first sync', 'Biometric authentication'],
      highlightNote:
        'Haven mobile app engineered with local-first caching, smooth 60fps gestures, and instant cloud sync.',
      samples: [
        {
          title: 'Haven Mobile App',
          windowLabel: 'Haven — Cross-Platform Mobile App',
          image: '/assets/projects/mobile-app/preview.jpeg',
          liveUrl:
            'https://expo.dev/accounts/hari0324/projects/haven/builds/95902460-227f-406b-bd4f-7bcb9adec252',
        },
      ],
    },
    {
      number: '03',
      id: 'ai-agents',
      slug: 'ai-solutions',
      title: 'AI Agents & Assistants',
      description:
        'Context-aware AI assistants trained on your business knowledge to automate support and operations.',
      icon: <Bot className="w-4 h-4 text-teal-accent" />,
      techStack: ['OpenAI', 'Google Gemini', 'Python / FastAPI'],
      pills: ['Custom RAG chatbots', 'Document search', '24/7 customer triage'],
      highlightNote:
        'Deployed intelligent RAG assistants with clickable source citations and enterprise safety guardrails.',
      samples: [
        {
          title: 'AI Assistant',
          windowLabel: 'AI Assistant — Intelligent Knowledge Agent',
          image: '/assets/projects/ai-assistant/preview.jpeg',
          liveUrl: 'https://project-1-ai-assistant.vercel.app/',
        },
      ],
    },
    {
      number: '04',
      id: 'automation',
      slug: 'automation',
      title: 'Automation',
      description:
        'End-to-end workflow automation connecting WhatsApp, CRM pipelines, invoicing, and team alerts.',
      icon: <Workflow className="w-4 h-4 text-cyan-400" />,
      techStack: ['n8n', 'WhatsApp Cloud API', 'Webhooks'],
      pills: ['WhatsApp auto-replies', 'CRM lead sync', 'Automated invoicing'],
      highlightNote:
        'Automated multi-channel lead capture and instant WhatsApp quote workflows running 24/7.',
      samples: [
        {
          title: 'Business Automation',
          windowLabel: 'Workflow & WhatsApp Automation Engine',
          image: '/assets/projects/automation/preview.jpeg',
        },
      ],
    },
    {
      number: '05',
      id: 'business-management',
      slug: 'business-management',
      title: 'Business Management Solutions',
      description:
        'Centralized operational dashboards, custom ERPs, and inventory portals tailored to your workflow.',
      icon: <BriefcaseBusiness className="w-4 h-4 text-teal-accent" />,
      techStack: ['React', 'Node.js', 'PostgreSQL'],
      pills: ['Live KPI dashboards', 'Role-based access', 'Inventory & billing'],
      highlightNote:
        'Replaced scattered spreadsheets with unified real-time operational dashboards and CSV audit exports.',
      samples: [
        {
          title: 'Business Dashboard',
          windowLabel: 'Enterprise Business Management Dashboard',
          image: '/assets/projects/business-management/preview.jpeg',
          liveUrl: 'https://e-commence-business-dashboard.vercel.app/',
        },
      ],
    },
    {
      number: '06',
      id: 'technical-integration',
      slug: 'technical-integration',
      title: 'Technical Integration & Maintenance',
      description:
        'Reliable API bridges, payment gateway setups, cloud hosting, and proactive uptime monitoring.',
      icon: <Cable className="w-4 h-4 text-sky-400" />,
      techStack: ['AWS', 'REST / GraphQL', 'Stripe API'],
      pills: ['API connectors', 'Payment gateways', 'Security & backups'],
      highlightNote:
        'Seamless synchronization between storefronts, payment processors, and cloud databases.',
      samples: [
        {
          title: 'Aureli Checkout & API',
          windowLabel: 'Stripe & Headless API Integration',
          image: '/assets/projects/ecommerce/preview.jpeg',
          liveUrl: 'https://aureli-ecomerce.vercel.app',
        },
      ],
    },
  ];

  // Track scroll progress through the sticky showcase container
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIndex = Math.floor(clamped * services.length);
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
    }
  });

  const scrollToStep = (index: number) => {
    if (!scrollContainerRef.current) return;
    const rect = scrollContainerRef.current.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableDistance = scrollContainerRef.current.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) {
      setActiveIndex(index);
      return;
    }
    const targetProgress = (index + 0.15) / services.length;
    window.scrollTo({
      top: containerTop + scrollableDistance * targetProgress,
      behavior: 'smooth',
    });
  };

  const getActiveSampleIndex = (serviceId: string) => activeSamples[serviceId] || 0;

  const setSampleIndex = (serviceId: string, index: number) => {
    setActiveSamples((prev) => ({ ...prev, [serviceId]: index }));
  };

  const activeService = services[activeIndex] || services[0];
  const currentSampleIdx = getActiveSampleIndex(activeService.id);
  const currentSample = activeService.samples[currentSampleIdx] || activeService.samples[0];

  const additionalServices = [
    {
      title: 'Digital Marketing',
      slug: 'digital-marketing',
      icon: <TrendingUp className="w-4 h-4 text-teal-accent" />,
      tag: 'SEO • Performance Ads • CRO',
    },
    {
      title: 'Content & Social Media Marketing',
      slug: 'content-social-marketing',
      icon: <Share2 className="w-4 h-4 text-cyan-400" />,
      tag: 'Brand Storytelling • Social Growth',
    },
  ];

  return (
    <section className="relative bg-[#060a14] border-t border-b border-white/[0.06]">
      {/* Scroll-Driven Sticky Showcase Container */}
      <div
        ref={scrollContainerRef}
        className="relative"
        style={{ height: `${services.length * 85}vh` }}
      >
        <div className="sticky top-0 min-h-screen flex flex-col justify-center py-20 sm:py-24 overflow-hidden">
          {/* Background ambient lighting */}
          <div className="absolute top-1/3 left-0 w-96 h-96 bg-teal-accent/[0.04] rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-accent/[0.04] rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Top Header Row + Step Switcher */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 sm:mb-12 border-b border-white/[0.08]">
              <div>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-none">
                  What we{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-accent via-cyan-300 to-sky-400">
                    do.
                  </span>
                </h2>
              </div>

              {/* Interactive Step Pills (01 - 06) */}
              <div className="flex flex-wrap items-center gap-2">
                {services.map((srv, idx) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => scrollToStep(idx)}
                    className={`px-3 py-1.5 rounded-full font-mono text-xs font-semibold transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'bg-teal-accent text-slate-950 shadow-[0_0_16px_rgba(0,245,212,0.4)]'
                        : 'bg-white/[0.04] border border-white/10 text-slate-400 hover:text-white hover:border-white/25'
                    }`}
                  >
                    {srv.number}
                  </button>
                ))}
              </div>
            </div>

            {/* Single Visible Service Stage — Transitions on Scroll */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -28 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Column: Active Service Details */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold tracking-widest text-teal-accent">
                      {activeService.number} / 0{services.length}
                    </span>
                    <span className="h-px flex-1 bg-white/[0.08]" />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-white tracking-tight leading-[1.15]">
                      {activeService.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                      {activeService.description}
                    </p>
                  </div>

                  {/* Tech Stack Row */}
                  <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300 font-medium">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10">
                      {activeService.icon}
                    </span>
                    {activeService.techStack.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        {idx > 0 && <span className="text-slate-600">•</span>}
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  {/* Capability Pills */}
                  <div className="flex flex-wrap gap-2">
                    {activeService.pills.map((pill) => (
                      <span
                        key={pill}
                        className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.03] border border-white/[0.12] text-slate-300"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  {/* Left-Bordered Highlight Note */}
                  <div className="border-l-2 border-teal-accent/80 pl-4 py-0.5">
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {activeService.highlightNote}
                    </p>
                  </div>

                  {/* Examples & Service Link */}
                  <div className="pt-1 space-y-2">
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      Examples & Details
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {activeService.samples.map((sample, sIdx) =>
                        sample.liveUrl ? (
                          <a
                            key={sample.title}
                            href={sample.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setSampleIndex(activeService.id, sIdx)}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0b1222] border border-white/10 hover:border-teal-accent/50 text-xs font-semibold text-white hover:text-teal-accent transition-all duration-200"
                          >
                            <span>{sample.title}</span>
                            <span className="text-[10px] font-mono text-teal-accent/80">Live</span>
                            <ExternalLink className="w-3 h-3 text-slate-400" />
                          </a>
                        ) : null
                      )}

                      <Link
                        to={`/services/${activeService.slug}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/10 hover:border-teal-accent/40 text-xs font-medium text-slate-300 hover:text-white transition-all duration-200"
                      >
                        <span>Explore Service</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-teal-accent" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right Column: Sample Project Browser Mockup Frame */}
                <div className="lg:col-span-7">
                  <div className="group relative rounded-2xl border border-white/[0.1] bg-[#0b101d] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)] hover:border-teal-accent/40 transition-all duration-500 overflow-hidden">
                    {/* macOS-style Browser Window Top Bar */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#101626] border-b border-white/[0.08]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15 group-hover:bg-rose-500/70 transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15 group-hover:bg-amber-500/70 transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15 group-hover:bg-emerald-500/70 transition-colors" />
                      </div>

                      <span className="text-[11px] font-mono text-slate-400 truncate px-3">
                        {currentSample.windowLabel}
                      </span>

                      <div className="w-10 flex justify-end">
                        {currentSample.liveUrl && (
                          <a
                            href={currentSample.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-teal-accent transition-colors"
                            aria-label={`Open ${currentSample.title}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Preview Image Area */}
                    {currentSample.liveUrl ? (
                      <a
                        href={currentSample.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block relative overflow-hidden bg-slate-950"
                      >
                        <img
                          src={currentSample.image}
                          alt={currentSample.title}
                          className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </a>
                    ) : (
                      <Link
                        to={`/services/${activeService.slug}`}
                        className="block relative overflow-hidden bg-slate-950"
                      >
                        <img
                          src={currentSample.image}
                          alt={currentSample.title}
                          className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </Link>
                    )}
                  </div>

                  {/* Interactive Carousel Dots if multiple samples exist */}
                  {activeService.samples.length > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-4">
                      {activeService.samples.map((sample, idx) => (
                        <button
                          key={sample.title}
                          type="button"
                          onClick={() => setSampleIndex(activeService.id, idx)}
                          aria-label={`Show ${sample.title}`}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            currentSampleIdx === idx
                              ? 'w-6 bg-teal-accent shadow-[0_0_8px_#00f5d4]'
                              : 'w-1.5 bg-white/25 hover:bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Simple Mention for Digital Marketing & Social Media Marketing (No Sample Image) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24 pt-6 relative z-10">
        <div className="pt-10 border-t border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500 block mb-2">
              Growth & Marketing Services
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {additionalServices.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0b1222]/80 border border-white/[0.08] hover:border-teal-accent/40 transition-all duration-300"
                >
                  <span className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                    {item.icon}
                  </span>
                  <div>
                    <span className="text-sm font-semibold text-white group-hover:text-teal-accent transition-colors block">
                      {item.title}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {item.tag}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-teal-accent transition-colors ml-1" />
                </Link>
              ))}
            </div>
          </div>

          <Button
            to="/services"
            variant="secondary"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Explore Complete Services Hub
          </Button>
        </div>
      </div>
    </section>
  );
};
