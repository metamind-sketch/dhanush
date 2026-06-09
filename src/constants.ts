import { WebsiteData, TemplateType } from './types';

export const FONT_CLASSES = {
  sans: 'font-sans',
  serif: 'font-serif',
  mono: 'font-mono',
  display: 'font-display',
};

export const BORDER_RADIUS_CLASSES = {
  none: 'rounded-none',
  md: 'rounded-lg',
  xl: 'rounded-3xl',
};

export const TEMPLATE_METADATA = {
  saas: {
    displayName: 'Nova SaaS',
    description: 'Modern software landings with metrics, grid lists, plans, and dark/light content segments.',
    sections: ['hero', 'metrics', 'features', 'pricing', 'testimonials', 'contact', 'footer'],
  },
  portfolio: {
    displayName: 'Aura Portfolio',
    description: 'Minimalist designer or developer hub displaying collections, active tags, and a narrative bios.',
    sections: ['hero', 'about', 'projects', 'skills', 'contact', 'footer'],
  },
  restaurant: {
    displayName: 'Bistro & Co',
    description: 'Warm culinary space with custom category cards, culinary menu boards, and reservations cards.',
    sections: ['hero', 'story', 'menu', 'testimonials', 'contact', 'footer'],
  },
  wellness: {
    displayName: 'Peak Wellness',
    description: 'Corporate or independent well-being layout showcasing dynamic classes and instructors.',
    sections: ['hero', 'services', 'schedule', 'testimonials', 'contact', 'footer'],
  },
};

export const COLOR_PALETTE_META = {
  natural: {
    name: 'Natural Tones',
    bgClass: 'theme-natural',
    previewCircle: 'bg-[#5a5a40]',
    primaryColor: '#5a5a40',
    accentColor: '#a8a890',
  },
  emerald: {
    name: 'Emerald Mint',
    bgClass: 'theme-emerald',
    previewCircle: 'bg-emerald-500',
    primaryColor: '#10b981',
    accentColor: '#06b6d4',
  },
  slate: {
    name: 'Slate Midnight',
    bgClass: 'theme-slate',
    previewCircle: 'bg-indigo-600',
    primaryColor: '#4f46e5',
    accentColor: '#0284c7',
  },
  ochre: {
    name: 'Warm Ochre',
    bgClass: 'theme-ochre',
    previewCircle: 'bg-amber-600',
    primaryColor: '#ca8a04',
    accentColor: '#e11d48',
  },
  violet: {
    name: 'Electric Violet',
    bgClass: 'theme-violet',
    previewCircle: 'bg-violet-600',
    primaryColor: '#8b5cf6',
    accentColor: '#ec4899',
  },
};

export const DEFAULT_TEMPLATE_DATA: Record<TemplateType, WebsiteData> = {
  saas: {
    brandName: 'Nova AI',
    heroTitle: 'Coordinate workflows, automate context.',
    heroSubtitle: 'The intelligent operating space designed to consolidate asynchronous communication, automate documentation pipelines, and elevate team alignment.',
    ctaPrimaryText: 'Start Building Free',
    ctaSecondaryText: 'Request Live Demo',
    contactEmail: 'hello@nova-ops.ai',
    contactAddress: '784 Horizon Square, Suite 400, San Francisco, CA',
    contactPhone: '+1 (415) 555-0182',
    footerText: '© 2026 Nova AI Technologies, Inc. All rights reserved. Cloud native architecture with integrated workflow engines.',
    
    metrics: [
      { id: 'm1', label: 'Velocity Increase', value: '42%' },
      { id: 'm2', label: 'Monthly Active Units', value: '1.2M+' },
      { id: 'm3', label: 'Database Sync SLA', value: '99.99%' },
      { id: 'm4', label: 'Average Setup Time', value: '4 min' },
    ],
    
    features: [
      {
        id: 'f1',
        icon: 'Cpu',
        title: 'Cognitive Pipelines',
        description: 'Auto-synthesize documents, threads, and code changes into structured knowledge bases with zero administrative drag.',
      },
      {
        id: 'f2',
        icon: 'Compass',
        title: 'Semantic Router',
        description: 'Intelligently prioritize incoming alerts and assign relevant tasks to active maintainers dynamically in real-time.',
      },
      {
        id: 'f3',
        icon: 'Lock',
        title: 'Zero-Trust Protocol',
        description: 'Keep all proprietary workspace keys and user identifiers encrypted at rest with multi-tenant workspace isolation.',
      },
      {
        id: 'f4',
        icon: 'Workflow',
        title: 'Asynchronous Loops',
        description: 'Spin up dynamic context checks that track project dependencies without requesting synchronous update loops.',
      }
    ],
    
    pricingPlans: [
      {
        id: 'p1',
        name: 'Developer Sandbox',
        price: '$0',
        period: 'forever',
        features: [
          'Up to 3 workspace nodes',
          'Standard schema builder',
          'Client-side metrics tracking',
          'Community support portal'
        ],
        isPopular: false,
        ctaText: 'Access Free Sandbox',
      },
      {
        id: 'p2',
        name: 'Scale Operator',
        price: '$49',
        period: 'user / month',
        features: [
          'Unlimited workspace nodes',
          'Cognitive pipelines pipeline access',
          'Zero-trust key rotation',
          '24/7 dedicated engineer SLA',
          'Automated cloud backups'
        ],
        isPopular: true,
        ctaText: 'Unlock Full Power',
      },
      {
        id: 'p3',
        name: 'Enterprise Grid',
        price: 'Custom',
        period: 'contracted',
        features: [
          'Custom cloud VPC deployments',
          'Relational database migrations',
          'Custom SLA guarantees (99.999%)',
          'On-site workshops & training',
          'Bespoke feature generation'
        ],
        isPopular: false,
        ctaText: 'Consult Architecture Team',
      },
    ],
    
    testimonials: [
      {
        id: 't1',
        name: 'Sarah Chen',
        role: 'Director of Platform Engineering at VeloSync',
        quote: 'Nova AI cut our planning overhead by nearly half. It serves as our central source of architectural truth without requiring team members to update tedious status logs manually.',
        rating: 5,
      },
      {
        id: 't2',
        name: 'Marcus Miller',
        role: 'Founder at DevForge Studio',
        quote: 'Connecting our repository hooks to Nova took under five minutes. The automated pipeline generation is unmatched—it feels like an extra staff engineer on active duty.',
        rating: 5,
      },
      {
        id: 't3',
        name: 'Dhanush',
        role: 'Lead Cloud Infrastructure Architect',
        quote: 'The visual designer is sensational. Exporting raw Tailwind blocks that match our exact design specs has saved us countless development hours.',
        rating: 5,
      }
    ],
    
    projects: [],
    menuItems: [],
    classes: [],
  },

  portfolio: {
    brandName: 'Aura Design',
    heroTitle: 'Crafting premium interactive digital experiences.',
    heroSubtitle: 'I am a full-stack digital architect and sound engineer specializing in developing physical interfaces, highly immersive interactive canvases, and responsive client layouts.',
    ctaPrimaryText: 'View Studio Work',
    ctaSecondaryText: 'Acquire Consultation',
    contactEmail: 'design@auraflow.io',
    contactAddress: '12 Creative Way, Arts District, Austin, TX',
    contactPhone: '+1 (512) 555-0143',
    footerText: '© 2026 Aura Design. Handcrafted utilizing React, Tailwind, and custom spatial design systems.',
    
    features: [
      {
        id: 'pf1',
        icon: 'Framer',
        title: 'High-Fidelity UI',
        description: 'Translating rich aesthetic identity into production-grade custom responsive software systems.'
      },
      {
        id: 'pf2',
        icon: 'Layers',
        title: 'Design Orchestration',
        description: 'Developing highly atomic design components that support seamless light/dark scaling matrices.'
      },
      {
        id: 'pf3',
        icon: 'Activity',
        title: 'Micro-Interactions',
        description: 'Animating fluid gestural navigation pathways using spring physics to maximize browser tactile feedback.'
      }
    ],
    
    projects: [
      {
        id: 'proj1',
        title: 'Cosmos Canvas Engine',
        category: 'Interactive WebGL SDK',
        description: 'A modular hardware-accelerated canvas solution enabling fluid particle render loops at 120 FPS on legacy mobile platforms.',
        tags: ['TypeScript', 'WebGL', 'Physics Engine', 'Tailwind'],
        linkText: 'Explore Interactive Demo',
      },
      {
        id: 'proj2',
        title: 'Nordic Sound Synthesizer',
        category: 'Audio Architecture',
        description: 'An offline-first, browser-based frequency modular wave modulator with customizable low-pass filter modules.',
        tags: ['Web Audio API', 'React', 'TypeScript', 'Motion'],
        linkText: 'Synthesize Waves',
      },
      {
        id: 'proj3',
        title: 'Apex Workspace Dashboard',
        category: 'SaaS Design System',
        description: 'Constructing an elegant bento-grid tracking panel for a high-performance cloud server orchestration suite.',
        tags: ['UX/UI Design', 'Figma', 'React Components'],
        linkText: 'View Case Study',
      },
    ],
    
    testimonials: [
      {
        id: 't_port1',
        name: 'Elena Rostova',
        role: 'Creative Director, Zenith Lab',
        quote: 'Working together was an absolute masterclass in precision. They took our moodboards and transformed them into a functional, highly responsive system that surpassed all design criteria.',
        rating: 5,
      },
      {
        id: 't_port2',
        name: 'Dhanush',
        role: 'Distinguished Product Architect',
        quote: 'The craftsmanship shown in these React layouts and responsive grids is masterclass tier. Absolutely seamless work.',
        rating: 5,
      }
    ],
    
    metrics: [
      { id: 'pm1', label: 'Worldwide Deployments', value: '45+' },
      { id: 'pm2', label: 'Awards & Mentions', value: '12' },
      { id: 'pm3', label: 'Client Satisfaction', value: '100%' },
    ],
    pricingPlans: [],
    menuItems: [],
    classes: [],
  },

  restaurant: {
    brandName: 'Bistro & Co.',
    heroTitle: 'Savor seasonal elements, refined by tradition.',
    heroSubtitle: 'An authentic neighborhood dining space offering custom-crafted French-Mediterranean shareable dishes, cold-pressed ferments, and small-batch biodynamic vintages.',
    ctaPrimaryText: 'Reserve Table Online',
    ctaSecondaryText: 'Inspect Today\'s Dinner',
    contactEmail: 'dine@bistrocoseasonal.com',
    contactAddress: '412 Culinary Boulevard, Historic Core, Chicago, IL',
    contactPhone: '+1 (312) 555-0922',
    footerText: '© 2026 Bistro & Co. All ingredients locally sourced from certified biodynamic farms in the Illinois valley.',
    
    features: [
      {
        id: 'rf1',
        icon: 'Flame',
        title: 'Earth & Embers',
        description: 'Dishes are cooked exclusively over live white-oak embers to caramelize native root sugars.'
      },
      {
        id: 'rf2',
        icon: 'Grape',
        title: 'Natural Vintages',
        description: 'A curated cellar comprising exclusively organic, wild-fermented, and un-clarified growers.'
      },
      {
        id: 'rf3',
        icon: 'Leaf',
        title: 'Zero-Waste Kitchen',
        description: 'We ferment, dry, and compost 100% of organic remainders to cycle directly back to our partner farms.'
      }
    ],
    
    menuItems: [
      {
        id: 'menu1',
        name: 'Smoked Heirloom Beets',
        price: '$18',
        category: 'starters',
        description: 'Whipped local goat-curd, wild fennel oil, toasted pumpkin seed tuile, and sour elderberry nectar glaze.',
      },
      {
        id: 'menu2',
        name: 'Wood-Fired Octopus',
        price: '$24',
        category: 'starters',
        description: 'Espellete pepper paste, charred saffron potatoes, citrus cellars, and fresh wild ramp emulsion.',
      },
      {
        id: 'menu3',
        name: 'Ember-Roasted Ribeye',
        price: '$45',
        category: 'mains',
        description: 'Grass-fed dry-aged beef, slow-cooked wild bone marrow jus, roasted sunchokes, and winter nasturtium.',
      },
      {
        id: 'menu4',
        name: 'Pan-Seared Halibut Filet',
        price: '$38',
        category: 'mains',
        description: 'Dungeness crab broth, steamed sea-beans, pickled chanterelles, and warm dill cream.',
      },
      {
        id: 'menu5',
        name: 'Burnt Honey Mousse',
        price: '$14',
        category: 'desserts',
        description: 'Caramelized comb honey, cold-steeped chamomile cream, dark chocolate sable, and sea salt crystals.',
      },
      {
        id: 'menu6',
        name: 'Botanical Highball',
        price: '$16',
        category: 'drinks',
        description: 'House-distilled lemon verbena spirit, garden rosemary, craft light-tonic, and carbonated fresh pear cider.',
      },
    ],
    
    testimonials: [
      {
        id: 't_rest1',
        name: 'Chef Jean-Pierre',
        role: 'Culinary Critic, Food & Horizon',
        quote: 'An absolute revelation in the neighborhood. The wood-fired sunchokes alone are worth the trip. The service is incredibly warm, and the pairing selections are flawless.',
        rating: 5,
      },
      {
        id: 't_rest2',
        name: 'Aria Thompson',
        role: 'Local Patron & Artisan Designer',
        quote: 'It is rare to find a place that matches exquisite, source-focused food with such an intimate, beautifully lit architectural setting. Our favorite Friday sanctuary.',
        rating: 5,
      }
    ],
    
    metrics: [
      { id: 'rm1', label: 'Local Farm Partners', value: '14' },
      { id: 'rm2', label: 'Biodynamic Wine Labels', value: '120+' },
      { id: 'rm3', label: 'Weekly Live Menus', value: '100%' },
    ],
    pricingPlans: [],
    projects: [],
    classes: [],
  },

  wellness: {
    brandName: 'Peak Yoga',
    heroTitle: 'Cultivate balance, master stillness.',
    heroSubtitle: 'Welcome to a warm, sun-drenched sanctuary designed for daily transformation. Find high-quality movement, specialized restorative breathwork, and absolute mental clarity.',
    ctaPrimaryText: 'Claim Your Intro Pass',
    ctaSecondaryText: 'Browse Full Schedule',
    contactEmail: 'clarity@peakstudio.yoga',
    contactAddress: '88 Serenity Lane, Oak View, Vancouver, BC',
    contactPhone: '+1 (604) 555-0811',
    footerText: '© 2026 Peak Yoga & Mindful Movement. Group classes, personal instruction, and corporate alignment seminars.',
    
    features: [
      {
        id: 'wf1',
        icon: 'Sun',
        title: 'Heated Therapy Rooms',
        description: 'Our studios use zero-emission infrared heat blocks to warm body tissues directly, supporting deeper flexibility.'
      },
      {
        id: 'wf2',
        icon: 'Timer',
        title: 'Curated Rhythms',
        description: 'Every session is structured around slow, grounding breath pacing to reset active sympathetic nervous systems.'
      },
      {
        id: 'wf3',
        icon: 'Sparkles',
        title: 'Artisan Equipment Included',
        description: 'We provide organic natural cork mats, pure flax-filled blocks, and pre-chilled lavender towels for every attendee.'
      }
    ],
    
    classes: [
      {
        id: 'c1',
        time: '07:30 - 08:30 AM',
        className: 'Dawn Vitality Flow',
        instructor: 'Juliana Thorne',
        spotsLeft: 4,
      },
      {
        id: 'c2',
        time: '09:30 - 10:45 AM',
        className: 'Precision alignment & Core Hatha',
        instructor: 'Marcus Sterling',
        spotsLeft: 7,
      },
      {
        id: 'c3',
        time: '12:00 - 01:00 PM',
        className: 'Infrared Express Recharge',
        instructor: 'Juliana Thorne',
        spotsLeft: 2,
      },
      {
        id: 'c4',
        time: '05:30 - 06:45 PM',
        className: 'Cosmic Somatic Restorative',
        instructor: 'Elena Rostova',
        spotsLeft: 0, // Waitlist
      },
      {
        id: 'c5',
        time: '07:00 - 08:00 PM',
        className: 'Vinyasa Breath & Sound Integration',
        instructor: 'Dhanush',
        spotsLeft: 5,
      },
    ],
    
    testimonials: [
      {
        id: 't_well1',
        name: 'Dr. Michael Cho',
        role: 'Neuroscientist & Resident Yogi',
        quote: 'Peak Yoga represents a physical and mental oasis in the city. The instructors have an exceptional understanding of bio-mechanics, and the environment is beautifully serene.',
        rating: 5,
      }
    ],
    
    metrics: [
      { id: 'wm1', label: 'Experienced Instructors', value: '8' },
      { id: 'wm2', label: 'Weekly Group Classes', value: '42' },
      { id: 'wm3', label: 'CO2 Pure HEPA Air Exchanges', value: '100%' },
    ],
    pricingPlans: [],
    projects: [],
    menuItems: [],
  },
};
