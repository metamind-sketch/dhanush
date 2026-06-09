import React from 'react';
import { WebsiteConfig, FeatureItem, TestimonialItem, MetricItem, PricingPlanItem, ProjectItem, MenuItem, ClassSessionItem } from '../types';
import { FONT_CLASSES, BORDER_RADIUS_CLASSES, COLOR_PALETTE_META } from '../constants';
import DynamicIcon from './DynamicIcon';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MapPin, Phone, Mail, Send, ChevronRight } from 'lucide-react';

interface TemplatePreviewProps {
  config: WebsiteConfig;
  onSelectSection: (sectionId: string) => void;
  activeSectionId: string | null;
  viewportMode: 'desktop' | 'tablet' | 'mobile';
}

export default function TemplatePreview({
  config,
  onSelectSection,
  activeSectionId,
  viewportMode,
}: TemplatePreviewProps) {
  const { data, typography, borderRadius, palette, hiddenSections, reorderedSections } = config;

  const fontClass = FONT_CLASSES[typography];
  const radiusClass = BORDER_RADIUS_CLASSES[borderRadius];
  const activePalette = COLOR_PALETTE_META[palette];

  // Map viewport to simulated device classes
  const viewportClasses = {
    desktop: 'w-full h-full max-w-full rounded-none border-0 shadow-none',
    tablet: 'w-[768px] h-[950px] rounded-3xl border-12 border-neutral-800 shadow-2xl my-6 mx-auto bg-white overflow-y-auto relative',
    mobile: 'w-[375px] h-[720px] rounded-[40px] border-12 border-neutral-800 shadow-2xl my-6 mx-auto bg-white overflow-y-auto relative',
  };

  const isSimulated = viewportMode !== 'desktop';

  // Section wrapper that adds hover indicator and selection badge in editing mode
  const renderSectionContainer = (id: string, children: React.ReactNode, title: string) => {
    if (hiddenSections.includes(id)) return null;
    const isActive = activeSectionId === id;

    return (
      <motion.div
        key={id}
        layoutId={`section-${id}`}
        onClick={(e) => {
          e.stopPropagation();
          onSelectSection(id);
        }}
        className={`group relative transition-all duration-300 cursor-pointer p-1 
          ${isActive 
            ? 'ring-2 ring-primary-500 ring-offset-2' 
            : 'hover:ring-1 hover:ring-primary-500/40 hover:ring-offset-1'
          }`}
      >
        {/* Hover/Active overlay controls */}
        <div className={`absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 items-center text-xs px-2 py-1 bg-neutral-900 text-white font-mono rounded shadow-lg`}>
          <span>{title}</span>
          <span className="text-primary-500">• Edit</span>
        </div>

        {children}
      </motion.div>
    );
  };

  // -------------------------------------------------------------
  // SECTIONS RENDERING
  // -------------------------------------------------------------

  const renderHero = () => (
    <div className="relative py-16 sm:py-24 px-6 md:px-12 bg-linear-to-b from-primary-50 to-white overflow-hidden">
      {/* Background blobs for subtle depth (Anti-AI-Slop: clean abstract shapes, no weird text) */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30 -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-100 rounded-full blur-3xl opacity-20 -ml-20 -mb-20"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Brand Label */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold mb-6 tracking-wide uppercase"
        >
          <DynamicIcon name="Sparkles" className="w-3.5 h-3.5" />
          <span>{data.brandName}</span>
        </motion.div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-neutral-900 leading-tight mb-6">
          {data.heroTitle}
        </h1>

        {/* Hero Subtitle */}
        <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          {data.heroSubtitle}
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className={`w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-medium shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 ${radiusClass}`}>
            {data.ctaPrimaryText}
          </button>
          <button className={`w-full sm:w-auto px-8 py-4 bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-800 font-medium transition-all transform hover:-translate-y-0.5 active:translate-y-0 ${radiusClass}`}>
            {data.ctaSecondaryText}
          </button>
        </div>
      </div>
    </div>
  );

  const renderMetrics = () => (
    <div className="py-12 bg-neutral-50 border-y border-neutral-100 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
          {data.metrics.map((metric) => (
            <div key={metric.id} className="text-center">
              <div className="text-3xl sm:text-5xl font-extrabold text-primary-600 mb-2 font-display">
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm text-neutral-500 font-medium uppercase tracking-wider font-sans">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderFeatures = () => (
    <div className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-4 h-auto">
            Engineered for Precision
          </h2>
          <p className="text-neutral-500 leading-relaxed font-light text-sm sm:text-base">
            Every module of {data.brandName} is crafted to ensure an exceptionally responsive and delightful workspace experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.features.map((feat) => (
            <div 
              key={feat.id} 
              className={`p-6 border border-neutral-100 bg-white hover:border-primary-200 hover:shadow-md transition-all group ${radiusClass}`}
            >
              <div className={`w-12 h-12 flex items-center justify-center bg-primary-50 text-primary-600 mb-6 group-hover:bg-primary-100 transition-colors ${radiusClass}`}>
                <DynamicIcon name={feat.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed font-light">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPricing = () => (
    <div className="py-20 px-6 md:px-12 bg-neutral-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-neutral-500 font-light text-sm sm:text-base">
            Configure the licensing node structure that pairs perfectly with your operational velocity.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {data.pricingPlans.map((plan) => (
            <div 
              key={plan.id}
              className={`bg-white border flex flex-col justify-between p-8 relative transition-all ${
                plan.isPopular 
                  ? 'border-primary-500 ring-2 ring-primary-500/10 shadow-lg scale-102 z-10' 
                  : 'border-neutral-200 hover:border-neutral-300'
              } ${radiusClass}`}
            >
              {plan.isPopular && (
                <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-primary-600 text-white text-xxs font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                  Recommended Choice
                </span>
              )}

              <div>
                <h3 className="text-lg font-extrabold text-neutral-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1.5 mb-6">
                  <span className="text-3xl sm:text-4xl font-extrabold text-neutral-900">{plan.price}</span>
                  <span className="text-sm text-neutral-500 font-light">/ {plan.period}</span>
                </div>

                <ul className="space-y-3.5 mb-8 text-sm">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-neutral-600">
                      <DynamicIcon name="Check" className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                      <span className="font-light">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className={`w-full py-3.5 font-medium transition-colors text-center text-sm ${
                plan.isPopular 
                  ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm' 
                  : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-800'
              } ${radiusClass}`}>
                {plan.ctaText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTestimonials = () => (
    <div className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900">What Partners Are Saying</h2>
        </div>

        <div className="space-y-12">
          {data.testimonials.map((test) => (
            <div key={test.id} className="relative pl-6 sm:pl-10 border-l-4 border-primary-500">
              <div className="flex gap-1 mb-4 text-amber-500">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <blockquote className="text-lg sm:text-xl text-neutral-700 font-light italic mb-4 leading-relaxed">
                "{test.quote}"
              </blockquote>
              <div>
                <cite className="not-italic font-bold text-neutral-900 text-sm sm:text-base">{test.name}</cite>
                <span className="text-xs text-neutral-400 block mt-0.5 font-mono">{test.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // PORTFOLIO SPECIFIC SECTIONS
  const renderAbout = () => (
    <div className="py-20 px-6 md:px-12 bg-neutral-50">
      <div className="max-w-4xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-4">
          <div className={`w-44 h-44 mx-auto bg-primary-100 relative overflow-hidden flex items-center justify-center ${radiusClass}`}>
            {/* Visual avatar/logo style */}
            <DynamicIcon name="Sparkles" className="w-16 h-16 text-primary-500" />
          </div>
        </div>
        <div className="md:col-span-8 text-center md:text-left">
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">Architectural Philosophy</h2>
          <p className="text-neutral-600 font-light leading-relaxed mb-6">
            I build elegant interfaces and custom tools with clean visual logic. My design methodology centers on grid alignments, robust component structures, and responsive sizing strategies. I believe high-quality typography is the foundation of digital excellence.
          </p>
          <div className="flex gap-6 justify-center md:justify-start font-mono text-xs text-neutral-400">
            <div>
              <span className="text-primary-600 block text-lg font-bold font-sans">100%</span>
              Client Success
            </div>
            <div>
              <span className="text-primary-600 block text-lg font-bold font-sans">45+</span>
              Projects Delivered
            </div>
            <div>
              <span className="text-primary-600 block text-lg font-bold font-sans">5 Years</span>
              Design Experience
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-4">Curated Projects Portfolio</h2>
          <p className="text-neutral-500 font-light">Interactive engineering and clean architectural examples.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.projects.map((proj) => (
            <div key={proj.id} className={`border border-neutral-100 p-6 flex flex-col justify-between bg-white hover:border-primary-200 hover:shadow-md transition-all ${radiusClass}`}>
              <div>
                <span className="text-xs uppercase tracking-wider font-mono text-primary-600">{proj.category}</span>
                <h3 className="text-lg font-bold text-neutral-900 mt-2 mb-3">{proj.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed font-light mb-6">{proj.description}</p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {proj.tags.map((tag, idx) => (
                    <span key={idx} className="text-xxs font-mono bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 cursor-pointer">
                  <span>{proj.linkText}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSkills = () => (
    <div className="py-16 bg-neutral-50 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-neutral-900 mb-10">Capabilities Stack</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {['React / Vite', 'TypeScript', 'Tailwind CSS v4', 'UI Engineering', 'Dynamic Motion Physics', 'Web Audio API', 'Google Cloud Container Ingress', 'Google Gemini AI Integration', 'Responsive Device Frameworks', 'Core Architectural Semantics'].map((skill, idx) => (
            <span key={idx} className={`bg-white border border-neutral-200 text-neutral-700 px-4 py-2 text-sm font-medium ${radiusClass}`}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  // RESTAURANT SPECIFIC SECTIONS
  const renderStory = () => (
    <div className="py-20 px-6 md:px-12 bg-neutral-50">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-xs uppercase tracking-widest font-mono text-primary-600 font-semibold mb-3 block">Welcome to Bistro & Co.</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 mb-6 font-serif">A sanctuary for true culinary appreciation</h2>
        <p className="text-lg text-neutral-600 leading-relaxed font-light max-w-3xl mx-auto mb-8 font-serif italic">
          "Our menu changes with the cycles of the moon. Every plate has a lineage traced directly from the soil, refined by traditional techniques in our wood-fired oven."
        </p>
        <div className="w-16 h-0.5 bg-primary-600 mx-auto"></div>
      </div>
    </div>
  );

  const renderMenu = () => {
    const renderCategory = (catId: 'starters' | 'mains' | 'desserts' | 'drinks', displayName: string) => {
      const items = data.menuItems.filter((m) => m.category === catId);
      if (items.length === 0) return null;

      return (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-neutral-900 border-b border-neutral-200 pb-2 mb-6 font-serif tracking-tight">
            {displayName}
          </h3>
          <div className="space-y-8">
            {items.map((item) => (
              <div key={item.id} className="group">
                <div className="flex justify-between items-baseline gap-4">
                  <h4 className="text-base sm:text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors font-serif">
                    {item.name}
                  </h4>
                  <div className="grow border-b border-dotted border-neutral-200 mx-2"></div>
                  <span className="text-base sm:text-lg font-bold font-mono text-neutral-800">{item.price}</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-500 font-light mt-1 max-w-2xl font-sans">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    };

    return (
      <div className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-4 font-serif">The Culinary Card</h2>
            <p className="text-neutral-500 font-light text-sm">Dishes and pairings created from fresh elements today.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-12">
              {renderCategory('starters', 'First Offerings')}
              {renderCategory('desserts', 'Ember Desserts')}
            </div>
            <div className="space-y-12">
              {renderCategory('mains', 'Principal Dishes')}
              {renderCategory('drinks', 'Bar & Botanicals')}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // WELLNESS SPECIFIC SECTIONS
  const renderSchedule = () => (
    <div className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-4">Today's Practice Schedule</h2>
          <p className="text-neutral-500 font-light">Claim your space in our organic heated sanctuary.</p>
        </div>

        <div className="border border-neutral-200 divide-y divide-neutral-100 rounded-2xl overflow-hidden shadow-sm">
          {data.classes.map((cls) => {
            const isFull = cls.spotsLeft === 0;

            return (
              <div key={cls.id} className="p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white hover:bg-neutral-50 transition-colors">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono text-primary-600 bg-primary-50 px-2 py-0.5 rounded font-semibold">
                      {cls.time}
                    </span>
                    {isFull ? (
                      <span className="text-xxs font-semibold bg-red-50 text-red-600 px-2 py-0.5 rounded">
                        Waitlist Only
                      </span>
                    ) : (
                      <span className="text-xxs font-semibold bg-green-50 text-green-600 px-2 py-0.5 rounded">
                        {cls.spotsLeft} spots remaining
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900">{cls.className}</h3>
                  <p className="text-xs text-neutral-400">Led by instructor: <span className="font-semibold text-neutral-600">{cls.instructor}</span></p>
                </div>

                <button 
                  disabled={isFull}
                  className={`px-5 py-2.5 text-xs font-semibold sm:w-auto w-full transition-all text-center ${
                    isFull 
                      ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                      : 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm'
                  } ${radiusClass}`}
                >
                  {isFull ? 'Waitlist Space' : 'Book Practice'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  // SHARED CONTACT & FOOTER LAYOUT
  const renderContact = () => {
    return (
      <div className="py-20 px-6 md:px-12 bg-neutral-900 text-white rounded-t-[40px] shadow-inner">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-6">Contact & Inquiries</h2>
              <p className="text-neutral-400 font-light leading-relaxed mb-8 text-sm">
                Have specific layout requests, architecture alignments, or wish to finalize a session? Message our coordination office to finalize variables.
              </p>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-neutral-300 font-light">{data.contactAddress}</span>
                </div>
                <div className="flex items-center gap-3.5">
                  <Mail className="w-5 h-5 text-primary-500 shrink-0" />
                  <span className="text-neutral-300 font-light">{data.contactEmail}</span>
                </div>
                <div className="flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-primary-500 shrink-0" />
                  <span className="text-neutral-300 font-light">{data.contactPhone}</span>
                </div>
              </div>
            </div>

            <div className="bg-neutral-800 p-6 sm:p-8 rounded-2xl border border-neutral-700">
              <h3 className="text-lg font-bold mb-4">Direct Message</h3>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">Your Name</label>
                  <input type="text" placeholder="Alex Chen" className="w-full bg-neutral-950 border border-neutral-700 rounded-lg p-2.5 text-sm font-light text-white focus:outline-none focus:border-primary-500" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">Email Address</label>
                  <input type="email" placeholder="alex@example.com" className="w-full bg-neutral-950 border border-neutral-700 rounded-lg p-2.5 text-sm font-light text-white focus:outline-none focus:border-primary-500" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider mb-1.5">Message / Inquiry</label>
                  <textarea rows={3} placeholder="Describe your context query..." className="w-full bg-neutral-950 border border-neutral-700 rounded-lg p-2.5 text-sm font-light text-white focus:outline-none focus:border-primary-500 resize-none"></textarea>
                </div>
                <button type="submit" className={`w-full py-3 bg-primary-600 hover:bg-primary-700 font-semibold text-center text-sm transition-colors flex items-center justify-center gap-2 ${radiusClass}`}>
                  <span>Transmit Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderFooter = () => (
    <footer className="bg-neutral-950 text-neutral-500 py-12 px-6 border-t border-neutral-800/60 text-xs">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
        <div className="space-y-2">
          <div className="text-white font-bold text-sm tracking-wider uppercase">{data.brandName}</div>
          <p className="max-w-md text-neutral-400 font-light leading-relaxed">
            {data.footerText}
          </p>
        </div>
        <div className="flex gap-4 font-mono">
          <span className="hover:text-white cursor-pointer">Security Specs</span>
          <span>•</span>
          <span className="hover:text-white cursor-pointer">Export Ledger</span>
          <span>•</span>
          <span className="hover:text-white cursor-pointer">Licensing Node</span>
        </div>
      </div>
    </footer>
  );

  // Dispatch layout matching
  const getSectionRenderer = (sectionKey: string) => {
    switch (sectionKey) {
      // Common
      case 'hero': return { render: renderHero, title: 'Hero banner' };
      case 'metrics': return { render: renderMetrics, title: 'Metrics dashboard' };
      case 'features': return { render: renderFeatures, title: 'Value statements' };
      case 'pricing': return { render: renderPricing, title: 'Pricing grids' };
      case 'testimonials': return { render: renderTestimonials, title: 'Endorsements' };
      case 'contact': return { render: renderContact, title: 'Inquiries section' };
      case 'footer': return { render: renderFooter, title: 'Copyright foot' };
      
      // Portfolio
      case 'about': return { render: renderAbout, title: 'Narrative credentials' };
      case 'projects': return { render: renderProjects, title: 'Work items grid' };
      case 'skills': return { render: renderSkills, title: 'Competence matrix' };

      // Restaurant
      case 'story': return { render: renderStory, title: 'Culinary prose' };
      case 'menu': return { render: renderMenu, title: 'Cuisine board' };

      // Wellness
      case 'services': return { render: renderFeatures, title: 'Core services' };
      case 'schedule': return { render: renderSchedule, title: 'Class timetable' };

      default: return null;
    }
  };

  return (
    <div className={`w-full h-full bg-neutral-100 p-1 md:p-6 overflow-y-auto ${activePalette.bgClass} ${fontClass}`}>
      <div className={`${viewportClasses[viewportMode]} shadow-inner transition-all flex flex-col bg-primary-50 overflow-x-hidden relative`}>
        {/* Device specific address bar simulated overlay */}
        {isSimulated && (
          <div className="sticky top-0 bg-neutral-900 text-neutral-400 text-xxs font-mono py-2 px-6 flex items-center justify-between border-b border-neutral-800 z-50 rounded-t-lg shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
            </div>
            <div className="bg-neutral-800 px-10 py-1 rounded-md text-neutral-300 w-1/2 text-center overflow-hidden text-ellipsis whitespace-nowrap">
              https://{data.brandName.toLowerCase().replace(/\s+/g, '') || 'preview'}.template
            </div>
            <div className="w-8"></div>
          </div>
        )}

        {/* Dynamic rendered layout structure */}
        <div className="grow">
          <AnimatePresence mode="popLayout">
            {reorderedSections.map((sectionId) => {
              const info = getSectionRenderer(sectionId);
              if (!info) return null;
              return renderSectionContainer(sectionId, info.render(), info.title);
            })}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
