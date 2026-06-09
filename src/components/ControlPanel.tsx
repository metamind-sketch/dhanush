import React, { useState } from 'react';
import { WebsiteConfig, TemplateType, TypographyMood, ColorPalette, BorderRadiusOption, FeatureItem, TestimonialItem, MetricItem, PricingPlanItem, ProjectItem, MenuItem, ClassSessionItem } from '../types';
import { TEMPLATE_METADATA, COLOR_PALETTE_META, DEFAULT_TEMPLATE_DATA } from '../constants';
import { LayoutGrid, Palette, Type, Sliders, FileCode, Plus, Trash2, ArrowUp, ArrowDown, Eye, EyeOff, Check, Copy, Sparkles, BookOpen, Utensils, HeartHandshake, PhoneCall } from 'lucide-react';

interface ControlPanelProps {
  config: WebsiteConfig;
  onChangeConfig: (newConfig: WebsiteConfig) => void;
  activeSectionId: string | null;
  onSelectSection: (sectionId: string | null) => void;
}

export default function ControlPanel({
  config,
  onChangeConfig,
  activeSectionId,
  onSelectSection,
}: ControlPanelProps) {
  const [activeTab, setActiveTab] = useState<'layout' | 'design' | 'copy' | 'lists' | 'export'>('layout');
  const [copied, setCopied] = useState(false);

  const { template, typography, palette, borderRadius, data, hiddenSections, reorderedSections } = config;

  // Utility to push state changes upstream
  const updateConfig = (updater: (prev: WebsiteConfig) => void) => {
    const next = JSON.parse(JSON.stringify(config)) as WebsiteConfig; // deep copy
    updater(next);
    onChangeConfig(next);
  };

  const handleTemplateChange = (newTemplate: TemplateType) => {
    updateConfig((draft) => {
      draft.template = newTemplate;
      // Also repopulate sections and default data structure
      const meta = TEMPLATE_METADATA[newTemplate];
      draft.reorderedSections = [...meta.sections];
      draft.hiddenSections = [];
      
      // Load template default values
      draft.data = JSON.parse(JSON.stringify(DEFAULT_TEMPLATE_DATA[newTemplate]));
    });
  };

  const handleMoveSection = (idx: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= reorderedSections.length) return;

    updateConfig((draft) => {
      const temp = draft.reorderedSections[idx];
      draft.reorderedSections[idx] = draft.reorderedSections[targetIdx];
      draft.reorderedSections[targetIdx] = temp;
    });
  };

  const handleToggleHideSection = (sectionId: string) => {
    updateConfig((draft) => {
      if (draft.hiddenSections.includes(sectionId)) {
        draft.hiddenSections = draft.hiddenSections.filter((id) => id !== sectionId);
      } else {
        draft.hiddenSections.push(sectionId);
      }
    });
  };

  // -------------------------------------------------------------
  // LIST OPERATIONS
  // -------------------------------------------------------------

  const handleAddListItem = (listKey: 'features' | 'testimonials' | 'metrics' | 'pricingPlans' | 'projects' | 'menuItems' | 'classes') => {
    updateConfig((draft) => {
      const id = 'new_' + Date.now();
      let newItem: any;

      switch (listKey) {
        case 'features':
          newItem = { id, icon: 'Sparkles', title: 'New Core Feature', description: 'Brief statement summarizing this value proposition module.' };
          break;
        case 'testimonials':
          newItem = { id, name: 'Client Name', role: 'Partner / Supervisor', quote: 'A highly responsive integration that delivered outstanding values.', rating: 5 };
          break;
        case 'metrics':
          newItem = { id, label: 'Performance Metric', value: '100%' };
          break;
        case 'pricingPlans':
          newItem = { id, name: 'Growth Tier', price: '$29', period: 'month', features: ['Core API access', 'Priority support', 'Weekly backup logs'], isPopular: false, ctaText: 'Activate Tier Plan' };
          break;
        case 'projects':
          newItem = { id, title: 'Epic Code Base', category: 'Web App', description: 'Interactive React components featuring scalable layout frames.', tags: ['React', 'TypeScript', 'Tailwind'], linkText: 'View Studio Work' };
          break;
        case 'menuItems':
          newItem = { id, name: 'Warm Chef special', price: '$21', category: 'mains', description: 'Slow cooked organic elements with wild root spices and oils.' };
          break;
        case 'classes':
          newItem = { id, time: '09:00 - 10:00 AM', className: 'Restorative Meditation', instructor: 'Juliana Thorne', spotsLeft: 5 };
          break;
      }

      (draft.data as any)[listKey].push(newItem);
    });
  };

  const handleRemoveListItem = (listKey: string, itemId: string) => {
    updateConfig((draft) => {
      (draft.data as any)[listKey] = ((draft.data as any)[listKey] as any[]).filter((item) => item.id !== itemId);
    });
  };

  const handleUpdateListItem = (listKey: string, itemId: string, field: string, value: any) => {
    updateConfig((draft) => {
      const list = (draft.data as any)[listKey] as any[];
      const item = list.find((i) => i.id === itemId);
      if (item) {
        if (field.startsWith('features.')) {
          // nested array update for pricing plan features list (splitting by comma)
          const fIdx = parseInt(field.split('.')[1]);
          item.features[fIdx] = value;
        } else {
          item[field] = value;
        }
      }
    });
  };

  // -------------------------------------------------------------
  // EXPORT ENGINE (REACTIVE TAILWIND/HTML GENERATOR)
  // -------------------------------------------------------------

  const generateExportCode = () => {
    const selectedPalette = COLOR_PALETTE_META[palette];
    const isSerif = typography === 'serif';
    const isMono = typography === 'mono';
    const isDisplay = typography === 'display';

    let fontStack = 'sans-serif';
    if (isSerif) fontStack = '"Cormorant Garamond", "Lora", "Playfair Display", serif';
    else if (isMono) fontStack = '"JetBrains Mono", monospace';
    else if (isDisplay) fontStack = '"Space Grotesk", sans-serif';

    const cleanAccentHex = selectedPalette.accentColor;
    const cleanPrimaryHex = selectedPalette.primaryColor;

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>\${data.brandName} - \${data.heroTitle}</title>
  <!-- Tailwind CSS Play CDN (Simple client-side compiler) -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: {
              50: '\${palette === 'emerald' ? '#ecfdf5' : palette === 'slate' ? '#e0f2fe' : palette === 'ochre' ? '#fffbeb' : palette === 'natural' ? '#fdfcf8' : '#faf5ff'}',
              500: '\${cleanPrimaryHex}',
              600: '\${palette === 'emerald' ? '#059669' : palette === 'slate' ? '#4338ca' : palette === 'ochre' ? '#b45309' : palette === 'natural' ? '#4a4a33' : '#7c3aed'}',
              700: '\${palette === 'emerald' ? '#047857' : palette === 'slate' ? '#3730a3' : palette === 'ochre' ? '#92400e' : palette === 'natural' ? '#3d3d30' : '#6d28d9'}',
            },
            accent: {
              500: '${cleanAccentHex}',
            }
          },
          fontFamily: {
            custom: [${fontStack}]
          }
        }
      }
    }
  </script>
  <style>
    body {
      font-family: ${fontStack};
    }
  </style>
</head>
<body class="bg-white text-slate-900 selection:bg-primary-500 selection:text-white">

  <!-- ================= HERO ================= -->
  ${hiddenSections.includes('hero') ? '' : `
  <section class="relative py-20 lg:py-32 px-6 bg-gradient-to-b from-primary-50 to-white overflow-hidden">
    <div class="max-w-4xl mx-auto text-center relative z-10">
      <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold mb-6 tracking-wide uppercase">
        🚀 ${data.brandName}
      </div>
      <h1 class="text-4xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight mb-6">
        ${data.heroTitle}
      </h1>
      <p class="text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
        ${data.heroSubtitle}
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="mailto:${data.contactEmail}" class="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-medium shadow-md transition-all rounded-${borderRadius}">
          ${data.ctaPrimaryText}
        </a>
        <a href="#contact" class="px-8 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 font-medium transition-all rounded-${borderRadius}">
          ${data.ctaSecondaryText}
        </a>
      </div>
    </div>
  </section>
  `}

  <!-- ================= VALUE STATEMENT / FEATURES ================= -->
  ${hiddenSections.includes('features') || hiddenSections.includes('services') ? '' : `
  <section class="py-20 px-6 max-w-5xl mx-auto">
    <div class="text-center max-w-2xl mx-auto mb-16">
      <h2 class="text-3xl font-bold tracking-tight text-slate-900 mb-4">Core Strengths</h2>
      <p class="text-slate-500 font-light text-sm sm:text-base">Pragmatically refined features suited for instant deployment.</p>
    </div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      ${data.features.map((feat) => `
      <div class="p-6 border border-slate-100 bg-white hover:border-primary-500/20 transition-all rounded-${borderRadius}">
        <div class="w-10 h-10 flex items-center justify-center bg-primary-50 text-primary-500 mb-6 rounded-${borderRadius}">
          ⚡
        </div>
        <h3 class="text-lg font-bold text-slate-900 mb-2">${feat.title}</h3>
        <p class="text-sm text-slate-500 leading-relaxed">${feat.description}</p>
      </div>
      `).join('')}
    </div>
  </section>
  `}

  <!-- ================= INQUIRIES & DETAILS ================= -->
  ${hiddenSections.includes('contact') ? '' : `
  <section id="contact" class="py-20 px-6 bg-slate-900 text-white">
    <div class="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
      <div>
        <h2 class="text-3xl font-bold tracking-tight mb-6">Contact & Inquiries</h2>
        <p class="text-slate-400 font-light mb-8 leading-relaxed">Let's coordinate on structural variables. Get in touch with our representative.</p>
        <div class="space-y-4 text-sm text-slate-300">
          <p>📍 ${data.contactAddress}</p>
          <p>✉️ <a href="mailto:${data.contactEmail}" class="hover:text-primary-500">${data.contactEmail}</a></p>
          <p>📞 ${data.contactPhone}</p>
        </div>
      </div>
      <div class="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <form onsubmit="event.preventDefault(); alert('Inquiry successfully simulated!')" class="space-y-4 text-sm text-slate-950">
          <input type="text" placeholder="Your Name" class="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white text-sm" required>
          <input type="email" placeholder="Your Email" class="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white text-sm" required>
          <textarea rows="3" placeholder="Message / Details" class="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white text-sm" required></textarea>
          <button type="submit" class="w-full py-2.5 bg-primary-500 text-white font-semibold transition-colors rounded-${borderRadius}">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </section>
  `}

  <footer class="bg-black text-slate-500 py-12 px-6 text-center text-xs">
    <div class="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
      <div class="text-sm font-semibold text-white uppercase tracking-wider">${data.brandName}</div>
      <p class="font-light">${data.footerText}</p>
    </div>
  </footer>

</body>
</html>`;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generateExportCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full md:w-[440px] border-r border-neutral-200 bg-white flex flex-col h-full shrink-0 z-30">
      {/* Editor Header */}
      <div className="p-4 sm:p-5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/60 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4 fill-white" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-extrabold text-neutral-900 tracking-tight leading-none">Studio Customizer</h1>
            <span className="text-xxs text-neutral-400 font-mono mt-0.5 block">Visual Website Assembly</span>
          </div>
        </div>
        <div className="flex bg-neutral-100 p-0.5 rounded-lg text-xs font-mono text-neutral-600 gap-1.5 px-2 py-1 select-none">
          {TEMPLATE_METADATA[template].displayName}
        </div>
      </div>

      {/* Editor Tabs Navigation */}
      <div className="flex border-b border-neutral-100 bg-white text-neutral-500 shrink-0 text-xxs sm:text-xs">
        <button
          onClick={() => { setActiveTab('layout'); onSelectSection(null); }}
          className={`flex-1 py-3 text-center border-b-2 font-medium flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'layout' ? 'border-primary-600 text-primary-600 bg-primary-50/20' : 'border-transparent hover:text-neutral-900 hover:bg-neutral-50'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>Structure</span>
        </button>

        <button
          onClick={() => { setActiveTab('design'); onSelectSection(null); }}
          className={`flex-1 py-3 text-center border-b-2 font-medium flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'design' ? 'border-primary-600 text-primary-600 bg-primary-50/20' : 'border-transparent hover:text-neutral-900 hover:bg-neutral-50'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Theme</span>
        </button>

        <button
          onClick={() => { setActiveTab('copy'); onSelectSection(null); }}
          className={`flex-1 py-3 text-center border-b-2 font-medium flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'copy' ? 'border-primary-600 text-primary-600 bg-primary-50/20' : 'border-transparent hover:text-neutral-900 hover:bg-neutral-50'
          }`}
        >
          <Type className="w-3.5 h-3.5" />
          <span>Copy</span>
        </button>

        <button
          onClick={() => { setActiveTab('lists'); onSelectSection(null); }}
          className={`flex-1 py-3 text-center border-b-2 font-medium flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'lists' ? 'border-primary-600 text-primary-600 bg-primary-50/20' : 'border-transparent hover:text-neutral-900 hover:bg-neutral-50'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Lists</span>
        </button>

        <button
          onClick={() => { setActiveTab('export'); onSelectSection(null); }}
          className={`flex-1 py-3 text-center border-b-2 font-medium flex flex-col sm:flex-row items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'export' ? 'border-primary-600 text-primary-600 bg-primary-50/20' : 'border-transparent hover:text-neutral-900 hover:bg-neutral-50'
          }`}
        >
          <FileCode className="w-3.5 h-3.5" />
          <span>Export</span>
        </button>
      </div>

      {/* Editor Tab Content */}
      <div className="grow overflow-y-auto p-4 sm:p-5 space-y-6">

        {/* ----------------- TAB: LAYOUTS & REORDERING ----------------- */}
        {activeTab === 'layout' && (
          <div className="space-y-6">
            {/* Template swap */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-800 flex items-center justify-between">
                <span>Select Target Website Layout</span>
                <span className="text-xxs font-normal text-neutral-400">Loads starter values</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['saas', 'portfolio', 'restaurant', 'wellness'] as TemplateType[]).map((t) => {
                  const isSelected = template === t;
                  const icons = {
                    saas: BookOpen,
                    portfolio: Utensils,
                    restaurant: HeartHandshake,
                    wellness: PhoneCall,
                  };
                  return (
                    <button
                      key={t}
                      onClick={() => handleTemplateChange(t)}
                      className={`p-3.5 border text-left flex flex-col justify-between transition-all rounded-xl ${
                        isSelected 
                          ? 'border-primary-500 bg-primary-50/30 ring-1 ring-primary-500/10' 
                          : 'border-neutral-200 hover:border-neutral-300'
                      }`}
                    >
                      <span className={`text-xs font-bold capitalize ${isSelected ? 'text-primary-700' : 'text-neutral-900'}`}>
                        {TEMPLATE_METADATA[t].displayName}
                      </span>
                      <span className="text-xxs text-neutral-400 mt-1.5 font-light tracking-wide leading-tight line-clamp-2">
                        {TEMPLATE_METADATA[t].description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Structure layout reordering system */}
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-neutral-800">Layout Section Ordering</label>
                <span className="text-xxs text-neutral-400">Click arrows or toggle visibility eye</span>
              </div>

              <div className="space-y-2 font-mono text-xs text-neutral-800">
                {reorderedSections.map((sectId, idx) => {
                  const isHidden = hiddenSections.includes(sectId);
                  const isFirst = idx === 0;
                  const isLast = idx === reorderedSections.length - 1;

                  return (
                    <div 
                      key={sectId}
                      className={`flex items-center justify-between p-3 border rounded-xl bg-neutral-50/60 ${
                        isHidden ? 'opacity-40 border-dashed' : 'border-neutral-200'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-neutral-400">#{idx + 1}</span>
                        <span className="font-sans font-bold capitalize text-neutral-800">{sectId}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {/* Up arrow */}
                        <button
                          disabled={isFirst}
                          onClick={() => handleMoveSection(idx, 'up')}
                          className="p-1 text-neutral-500 hover:text-neutral-900 disabled:opacity-20 disabled:hover:text-neutral-500 transition-colors"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>

                        {/* Down arrow */}
                        <button
                          disabled={isLast}
                          onClick={() => handleMoveSection(idx, 'down')}
                          className="p-1 text-neutral-500 hover:text-neutral-900 disabled:opacity-20 disabled:hover:text-neutral-500 transition-colors"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>

                        {/* Hide Eye */}
                        <button
                          onClick={() => handleToggleHideSection(sectId)}
                          className={`p-1.5 rounded hover:bg-neutral-200 transition-colors ${
                            isHidden ? 'text-red-500' : 'text-neutral-500'
                          }`}
                        >
                          {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ----------------- TAB: DESIGN & PALETTES ----------------- */}
        {activeTab === 'design' && (
          <div className="space-y-6">
            {/* Palette selections */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-800">Color Palette Theme</label>
              <div className="grid grid-cols-2 gap-2">
                {(['natural', 'emerald', 'slate', 'ochre', 'violet'] as ColorPalette[]).map((col) => {
                  const isSelected = palette === col;
                  const colData = COLOR_PALETTE_META[col];
                  return (
                    <button
                      key={col}
                      onClick={() => updateConfig((d) => { d.palette = col; })}
                      className={`p-3 border text-left flex items-center justify-between transition-all rounded-xl ${
                        isSelected ? 'border-primary-500 bg-primary-50/20 shadow-sm' : 'border-neutral-200 hover:border-neutral-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-3.5 h-3.5 rounded-full ${colData.previewCircle}`} />
                        <span className="text-xs font-bold text-neutral-900">{colData.name}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-primary-600" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typography mood */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-800">Global Typography Mood</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'sans', name: 'Swiss Sans', label: 'Inter Structure', cls: 'font-sans' },
                  { key: 'serif', name: 'Editorial Serif', label: 'Lora Literary', cls: 'font-serif' },
                  { key: 'mono', name: 'Tech Mono', label: 'JetBrains Code', cls: 'font-mono' },
                  { key: 'display', name: 'Bold Grotesk', label: 'Outfit Modern', cls: 'font-display' },
                ].map((font) => {
                  const isSelected = typography === font.key;
                  return (
                    <button
                      key={font.key}
                      onClick={() => updateConfig((d) => { d.typography = font.key as TypographyMood; })}
                      className={`p-3.5 border text-left flex flex-col justify-between transition-all rounded-xl ${
                        isSelected ? 'border-primary-500 bg-primary-50/30' : 'border-neutral-200 hover:border-neutral-300'
                      }`}
                    >
                      <span className="text-xs font-bold text-neutral-900 leading-none">{font.name}</span>
                      <span className={`text-xxs text-neutral-400 mt-2 ${font.cls}`}>{font.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Border radius presets */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-800">Border Radius Spec</label>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                {[
                  { key: 'none', label: '0px (Sharp)' },
                  { key: 'md', label: '8px (Modern)' },
                  { key: 'xl', label: '24px (Organic)' },
                ].map((rad) => {
                  const isSelected = borderRadius === rad.key;
                  return (
                    <button
                      key={rad.key}
                      onClick={() => updateConfig((d) => { d.borderRadius = rad.key as BorderRadiusOption; })}
                      className={`py-3 border font-sans text-xs transition-all rounded-xl ${
                        isSelected ? 'border-primary-500 bg-primary-50/30 text-primary-700 font-bold' : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                      }`}
                    >
                      {rad.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ----------------- TAB: PRIMARY COPY & DETAILS ----------------- */}
        {activeTab === 'copy' && (
          <div className="space-y-4">
            {/* Branding fields */}
            <div>
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Brand Name / Studio Logo</label>
              <input
                type="text"
                value={data.brandName}
                onChange={(e) => updateConfig((d) => { d.data.brandName = e.target.value; })}
                className="w-full border border-neutral-200 rounded-xl p-3 text-sm focus:outline-none focus:border-primary-500 text-neutral-800"
              />
            </div>

            <hr className="border-neutral-100" />

            {/* Hero Copy fields */}
            <div>
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Hero Display Heading</label>
              <input
                type="text"
                value={data.heroTitle}
                onChange={(e) => updateConfig((d) => { d.data.heroTitle = e.target.value; })}
                className="w-full border border-neutral-200 rounded-xl p-3 text-sm focus:outline-none focus:border-primary-500 text-neutral-800"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Hero Description Prose</label>
              <textarea
                rows={3}
                value={data.heroSubtitle}
                onChange={(e) => updateConfig((d) => { d.data.heroSubtitle = e.target.value; })}
                className="w-full border border-neutral-200 rounded-xl p-3 text-sm resize-none focus:outline-none focus:border-primary-500 text-neutral-800 font-light leading-relaxed"
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-semibold text-neutral-400 block mb-1">Primary CTA Button</label>
                <input
                  type="text"
                  value={data.ctaPrimaryText}
                  onChange={(e) => updateConfig((d) => { d.data.ctaPrimaryText = e.target.value; })}
                  className="w-full border border-neutral-200 rounded-xl p-3.5 text-xs focus:outline-none focus:border-primary-500 text-neutral-800"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-400 block mb-1">Secondary CTA Button</label>
                <input
                  type="text"
                  value={data.ctaSecondaryText}
                  onChange={(e) => updateConfig((d) => { d.data.ctaSecondaryText = e.target.value; })}
                  className="w-full border border-neutral-200 rounded-xl p-3.5 text-xs focus:outline-none focus:border-primary-500 text-neutral-800"
                />
              </div>
            </div>

            <hr className="border-neutral-100" />

            {/* Contact details */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block">Office Coordinates</label>
              <div>
                <span className="text-[10px] text-neutral-400 font-semibold block mb-1">Inquiry Email</span>
                <input
                  type="email"
                  value={data.contactEmail}
                  onChange={(e) => updateConfig((d) => { d.data.contactEmail = e.target.value; })}
                  className="w-full border border-neutral-200 rounded-xl p-3 text-sm focus:outline-none focus:border-primary-500 text-neutral-800"
                />
              </div>
              <div>
                <span className="text-[10px] text-neutral-400 font-semibold block mb-1">Telephone Line</span>
                <input
                  type="text"
                  value={data.contactPhone}
                  onChange={(e) => updateConfig((d) => { d.data.contactPhone = e.target.value; })}
                  className="w-full border border-neutral-200 rounded-xl p-3 text-sm focus:outline-none focus:border-primary-500 text-neutral-800"
                />
              </div>
              <div>
                <span className="text-[10px] text-neutral-400 font-semibold block mb-1">Physical Location Address</span>
                <input
                  type="text"
                  value={data.contactAddress}
                  onChange={(e) => updateConfig((d) => { d.data.contactAddress = e.target.value; })}
                  className="w-full border border-neutral-200 rounded-xl p-3 text-sm focus:outline-none focus:border-primary-500 text-neutral-800"
                />
              </div>
            </div>

            <hr className="border-neutral-100" />

            <div>
              <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-1">Footer Copyright Credit</label>
              <input
                type="text"
                value={data.footerText}
                onChange={(e) => updateConfig((d) => { d.data.footerText = e.target.value; })}
                className="w-full border border-neutral-200 rounded-xl p-3 text-sm focus:outline-none focus:border-primary-500 text-neutral-800"
              />
            </div>
          </div>
        )}

        {/* ----------------- TAB: DYNAMIC SUB-LISTS ----------------- */}
        {activeTab === 'lists' && (
          <div className="space-y-6">
            
            {/* Module 1: Value Features List */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center bg-neutral-100 py-1.5 px-3 rounded-lg">
                <span className="text-xs font-bold text-neutral-800">Value Features Grid</span>
                <button
                  onClick={() => handleAddListItem('features')}
                  className="text-primary-600 hover:text-primary-700 flex items-center gap-1 text-[11px] font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Feature</span>
                </button>
              </div>

              <div className="space-y-3">
                {data.features.map((feat, idx) => (
                  <div key={feat.id} className="p-3 border border-neutral-200 rounded-xl space-y-3 bg-neutral-50/30">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-neutral-400">Feature #{idx + 1}</span>
                      <button 
                        onClick={() => handleRemoveListItem('features', feat.id)} 
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-1">
                        <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Icon Lucide</span>
                        <input
                          type="text"
                          value={feat.icon}
                          onChange={(e) => handleUpdateListItem('features', feat.id, 'icon', e.target.value)}
                          className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none focus:border-primary-500"
                        />
                      </div>
                      <div className="col-span-2">
                        <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Feature Header</span>
                        <input
                          type="text"
                          value={feat.title}
                          onChange={(e) => handleUpdateListItem('features', feat.id, 'title', e.target.value)}
                          className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none focus:border-primary-500"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Brief Explanation</span>
                      <input
                        type="text"
                        value={feat.description}
                        onChange={(e) => handleUpdateListItem('features', feat.id, 'description', e.target.value)}
                        className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none focus:border-primary-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <hr className="border-neutral-100" />

            {/* Template specific item lists */}
            {template === 'saas' && (
              <div className="space-y-4">
                {/* SAAS Pricing packages list manager */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center bg-neutral-100 py-1.5 px-3 rounded-lg">
                    <span className="text-xs font-bold text-neutral-800">Licensing Plans</span>
                    <button
                      onClick={() => handleAddListItem('pricingPlans')}
                      className="text-primary-600 hover:text-primary-700 flex items-center gap-1 text-[11px] font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Plan</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {data.pricingPlans.map((plan, idx) => (
                      <div key={plan.id} className="p-3 border border-neutral-200 rounded-xl space-y-3 bg-neutral-50/30">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-neutral-400">Plan Spec #{idx + 1}</span>
                          <button 
                            onClick={() => handleRemoveListItem('pricingPlans', plan.id)} 
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="col-span-1">
                            <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Pricing Text</span>
                            <input
                              type="text"
                              value={plan.price}
                              onChange={(e) => handleUpdateListItem('pricingPlans', plan.id, 'price', e.target.value)}
                              className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none focus:border-primary-500"
                            />
                          </div>
                          <div className="col-span-2">
                            <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Plan Label</span>
                            <input
                              type="text"
                              value={plan.name}
                              onChange={(e) => handleUpdateListItem('pricingPlans', plan.id, 'name', e.target.value)}
                              className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none focus:border-primary-500"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={`popular-${plan.id}`}
                            checked={plan.isPopular}
                            onChange={(e) => handleUpdateListItem('pricingPlans', plan.id, 'isPopular', e.target.checked)}
                            className="accent-primary-600"
                          />
                          <label htmlFor={`popular-${plan.id}`} className="text-xxs text-neutral-600 font-bold">Highlight Plan Badge</label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {template === 'portfolio' && (
              <div className="space-y-4">
                {/* PORTFOLIO Projects list manager */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center bg-neutral-100 py-1.5 px-3 rounded-lg">
                    <span className="text-xs font-bold text-neutral-800">Projects Portfolio Collection</span>
                    <button
                      onClick={() => handleAddListItem('projects')}
                      className="text-primary-600 hover:text-primary-700 flex items-center gap-1 text-[11px] font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Project</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {data.projects.map((proj, idx) => (
                      <div key={proj.id} className="p-3 border border-neutral-200 rounded-xl space-y-3 bg-neutral-50/30">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-neutral-400">Project #{idx + 1}</span>
                          <button 
                            onClick={() => handleRemoveListItem('projects', proj.id)} 
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div>
                          <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Project Title</span>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) => handleUpdateListItem('projects', proj.id, 'title', e.target.value)}
                            className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none"
                          />
                        </div>

                        <div>
                          <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Category / Medium</span>
                          <input
                            type="text"
                            value={proj.category}
                            onChange={(e) => handleUpdateListItem('projects', proj.id, 'category', e.target.value)}
                            className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none"
                          />
                        </div>

                        <div>
                          <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Description Summary</span>
                          <textarea
                            rows={2}
                            value={proj.description}
                            onChange={(e) => handleUpdateListItem('projects', proj.id, 'description', e.target.value)}
                            className="w-full border border-neutral-200 rounded-lg p-2 text-xxs resize-none focus:outline-none"
                          ></textarea>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {template === 'restaurant' && (
              <div className="space-y-4">
                {/* RESTAURANT Culinary Item Board */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center bg-neutral-100 py-1.5 px-3 rounded-lg">
                    <span className="text-xs font-bold text-neutral-800">Bistro Dishes & Menu List</span>
                    <button
                      onClick={() => handleAddListItem('menuItems')}
                      className="text-primary-600 hover:text-primary-700 flex items-center gap-1 text-[11px] font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Dish</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {data.menuItems.map((dish, idx) => (
                      <div key={dish.id} className="p-3 border border-neutral-200 rounded-xl space-y-3 bg-neutral-50/30">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-neutral-400">Dish #{idx + 1}</span>
                          <button 
                            onClick={() => handleRemoveListItem('menuItems', dish.id)} 
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Dish Title</span>
                            <input
                              type="text"
                              value={dish.name}
                              onChange={(e) => handleUpdateListItem('menuItems', dish.id, 'name', e.target.value)}
                              className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none"
                            />
                          </div>
                          <div>
                            <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Price</span>
                            <input
                              type="text"
                              value={dish.price}
                              onChange={(e) => handleUpdateListItem('menuItems', dish.id, 'price', e.target.value)}
                              className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Meal Course</span>
                            <select
                              value={dish.category}
                              onChange={(e) => handleUpdateListItem('menuItems', dish.id, 'category', e.target.value)}
                              className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none bg-white text-neutral-800"
                            >
                              <option value="starters">Starters / Elements</option>
                              <option value="mains">Principal / Mains</option>
                              <option value="desserts">Sweet Mousse/Desserts</option>
                              <option value="drinks">Botanicals / Wines</option>
                            </select>
                          </div>
                          <div>
                            <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold">Ingredients brief</span>
                            <input
                              type="text"
                              value={dish.description}
                              onChange={(e) => handleUpdateListItem('menuItems', dish.id, 'description', e.target.value)}
                              className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {template === 'wellness' && (
              <div className="space-y-4">
                {/* WELLNESS practices list manager */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center bg-neutral-100 py-1.5 px-3 rounded-lg">
                    <span className="text-xs font-bold text-neutral-800">Wellness Schedule timetable</span>
                    <button
                      onClick={() => handleAddListItem('classes')}
                      className="text-primary-600 hover:text-primary-700 flex items-center gap-1 text-[11px] font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add practice</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {data.classes.map((cls, idx) => (
                      <div key={cls.id} className="p-3 border border-neutral-200 rounded-xl space-y-3 bg-neutral-50/30">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-neutral-400">Class Session #{idx + 1}</span>
                          <button 
                            onClick={() => handleRemoveListItem('classes', cls.id)} 
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div>
                          <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Practice Practice Name</span>
                          <input
                            type="text"
                            value={cls.className}
                            onChange={(e) => handleUpdateListItem('classes', cls.id, 'className', e.target.value)}
                            className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-3 gap-1.5">
                          <div className="col-span-1">
                            <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Schedule Hour</span>
                            <input
                              type="text"
                              value={cls.time}
                              onChange={(e) => handleUpdateListItem('classes', cls.id, 'time', e.target.value)}
                              className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none"
                            />
                          </div>
                          <div className="col-span-1">
                            <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Instructor</span>
                            <input
                              type="text"
                              value={cls.instructor}
                              onChange={(e) => handleUpdateListItem('classes', cls.id, 'instructor', e.target.value)}
                              className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none"
                            />
                          </div>
                          <div className="col-span-1">
                            <span className="text-[9px] text-neutral-400 block mb-0.5 font-semibold uppercase">Spots</span>
                            <input
                              type="number"
                              value={cls.spotsLeft}
                              onChange={(e) => handleUpdateListItem('classes', cls.id, 'spotsLeft', parseInt(e.target.value) || 0)}
                              className="w-full border border-neutral-200 rounded-lg p-2 text-xxs focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ----------------- TAB: DEPLOY & EXPORT CODE ----------------- */}
        {activeTab === 'export' && (
          <div className="space-y-4">
            <div className="bg-neutral-50 border border-neutral-200 p-4 rounded-xl space-y-3">
              <span className="text-xs font-bold text-neutral-800 uppercase tracking-widest block">Complete Code Ready</span>
              <p className="text-xs text-neutral-500 leading-normal font-light">
                Here is your fully synthesized webpage. Since we bundle the latest **Tailwind CSS elements**, you can drop this code block directly into any `.html` file browser! No complicated configurations or server operations required.
              </p>

              <button
                onClick={handleCopyCode}
                className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs flex items-center justify-center gap-2 rounded-xl transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied code to clipboard!' : 'Copy Code Output'}</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-neutral-500 uppercase block">Live Code Inspect Block</label>
              <div className="bg-neutral-950 text-neutral-300 font-mono text-[10px] p-4.5 rounded-xl max-h-[380px] overflow-auto border border-neutral-800 select-all whitespace-pre">
                {generateExportCode()}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
