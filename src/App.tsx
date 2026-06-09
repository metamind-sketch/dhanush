import React, { useState } from 'react';
import { WebsiteConfig, TemplateType } from './types';
import { DEFAULT_TEMPLATE_DATA, TEMPLATE_METADATA } from './constants';
import ControlPanel from './components/ControlPanel';
import TemplatePreview from './components/TemplatePreview';
import { Laptop, Tablet, Smartphone, RefreshCcw, Sparkles } from 'lucide-react';

export default function App() {
  // Initialize default config as Nova SaaS
  const [config, setConfig] = useState<WebsiteConfig>({
    template: 'saas',
    typography: 'serif',
    palette: 'natural',
    borderRadius: 'md',
    data: JSON.parse(JSON.stringify(DEFAULT_TEMPLATE_DATA.saas)),
    hiddenSections: [],
    reorderedSections: [...TEMPLATE_METADATA.saas.sections],
  });

  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  // Hard Reset current template to initial values
  const handleResetTemplate = () => {
    const freshData = JSON.parse(JSON.stringify(DEFAULT_TEMPLATE_DATA[config.template]));
    const meta = TEMPLATE_METADATA[config.template];
    
    setConfig((prev) => ({
      ...prev,
      data: freshData,
      hiddenSections: [],
      reorderedSections: [...meta.sections],
    }));
    setActiveSectionId(null);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-neutral-100 overflow-hidden text-neutral-800 font-sans" id="builder-root">
      
      {/* Top Application Toolbar */}
      <header className="h-[56px] bg-white border-b border-neutral-200 px-6 flex items-center justify-between shrink-0 z-45" id="app-header">
        {/* Brand identity */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-linear-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-4 h-4 fill-white" />
          </div>
          <div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-neutral-900 leading-none block">WebStudio Canvas</span>
            <span className="text-[10px] text-neutral-400 font-medium font-mono mt-0.5 block">Vite / React Architecture</span>
          </div>
        </div>

        {/* Dynamic section indicator */}
        <div className="hidden md:flex items-center gap-2 bg-neutral-50 px-4 py-1.5 rounded-full border border-neutral-100 text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-neutral-500 font-light">Status:</span>
          <span className="font-semibold text-neutral-700 capitalize">
            {activeSectionId ? `Editing Section #${activeSectionId}` : 'Idle Canvas Ready'}
          </span>
        </div>

        {/* Viewport frames toggle buttons + Global action buttons */}
        <div className="flex items-center gap-4">
          
          {/* Simulated device toggle */}
          <div className="flex items-center bg-neutral-100 p-1 rounded-xl">
            <button
              onClick={() => setViewportMode('desktop')}
              className={`p-1.5 rounded-lg transition-all ${
                viewportMode === 'desktop' 
                  ? 'bg-white text-primary-600 shadow-sm' 
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
              title="Desktop view"
            >
              <Laptop className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewportMode('tablet')}
              className={`p-1.5 rounded-lg transition-all ${
                viewportMode === 'tablet' 
                  ? 'bg-white text-primary-600 shadow-sm' 
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
              title="Tablet view"
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewportMode('mobile')}
              className={`p-1.5 rounded-lg transition-all ${
                viewportMode === 'mobile' 
                  ? 'bg-white text-primary-600 shadow-sm' 
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
              title="Mobile view"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleResetTemplate}
            className="flex items-center gap-1.5 px-3 py-2 border border-neutral-200 hover:bg-neutral-50 bg-white font-semibold text-xs rounded-xl text-neutral-700 transition-colors cursor-pointer"
            title="Reset active layout"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Content</span>
          </button>
        </div>
      </header>

      {/* Main workspace (split pane setup: Left is control sidebar, Right is viewport interactive display canvas) */}
      <div className="flex flex-1 flex-col md:flex-row overflow-hidden relative" id="workspace-container">
        
        {/* Editor Sidebar */}
        <ControlPanel
          config={config}
          onChangeConfig={setConfig}
          activeSectionId={activeSectionId}
          onSelectSection={setActiveSectionId}
        />

        {/* Preview Frame */}
        <div className="grow h-full overflow-hidden bg-neutral-100 flex flex-col pt-0 pb-1" id="preview-workspace">
          <TemplatePreview
            config={config}
            onSelectSection={setActiveSectionId}
            activeSectionId={activeSectionId}
            viewportMode={viewportMode}
          />
        </div>

      </div>

    </div>
  );
}
