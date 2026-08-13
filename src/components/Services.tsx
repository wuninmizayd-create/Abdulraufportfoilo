import React, { useState } from 'react';
import { 
  Palette, Wand2, Sparkles, CheckCircle2, ArrowRight, Copy, Check, 
  Utensils, GraduationCap, Building2, Moon, HeartPulse, Scissors, 
  ShoppingBag, Store, Home, Calendar, RefreshCw, SlidersHorizontal 
} from 'lucide-react';
import { SERVICES, FLYER_CATEGORIES, AI_MARKETING_PRESETS, PERSONAL_INFO } from '../data/portfolioData';

export const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flyers' | 'ai-image' | 'ai-content'>('flyers');
  
  // Service 1 State: Selected Flyer Category
  const [selectedCategory, setSelectedCategory] = useState(FLYER_CATEGORIES[0]);

  // Service 2 State: Interactive Before & After Slider
  const [sliderPosition, setSliderPosition] = useState(50);
  const [editingServiceType, setEditingServiceType] = useState('Background Removal');

  // Service 3 State: Live AI Marketing Copy Generator
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [customBusinessName, setCustomBusinessName] = useState('');
  const [copiedStatus, setCopiedStatus] = useState(false);

  // Category Icons mapping
  const categoryIcons: Record<string, React.FC<{ className?: string }>> = {
    Utensils, GraduationCap, Building2, Moon, HeartPulse, Scissors,
    ShoppingBag, Store, Home, Calendar
  };

  const handleCopyCaption = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-blue-600/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-600/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>My Core Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight">
            Three High-Demand <span className="gold-text">Digital Services</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Focused exclusively on the three digital skills local businesses need most to attract clients, increase sales, and build a modern online presence.
          </p>
        </div>

        {/* Core 3 Services Overview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {SERVICES.map((service) => {
            const isSelected = (
              (service.id === 'flyer-design' && activeTab === 'flyers') ||
              (service.id === 'ai-image-editing' && activeTab === 'ai-image') ||
              (service.id === 'ai-content-marketing' && activeTab === 'ai-content')
            );

            return (
              <div
                key={service.id}
                onClick={() => {
                  if (service.id === 'flyer-design') setActiveTab('flyers');
                  if (service.id === 'ai-image-editing') setActiveTab('ai-image');
                  if (service.id === 'ai-content-marketing') setActiveTab('ai-content');
                }}
                className={`cursor-pointer glass-card p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden ${
                  isSelected
                    ? 'border-amber-400/80 bg-slate-900/90 shadow-2xl shadow-blue-900/30 ring-1 ring-amber-400/50'
                    : 'border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-extrabold font-heading text-slate-700 group-hover:text-slate-600">
                    {service.number}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-bold">
                    {service.badge}
                  </span>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 border border-blue-500/30 text-amber-400 flex items-center justify-center mb-4 shadow-md">
                  {service.id === 'flyer-design' && <Palette className="w-6 h-6" />}
                  {service.id === 'ai-image-editing' && <Wand2 className="w-6 h-6" />}
                  {service.id === 'ai-content-marketing' && <Sparkles className="w-6 h-6" />}
                </div>

                <h3 className="text-xl font-bold text-white font-heading mb-2">{service.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">{service.shortDesc}</p>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-amber-400">
                  <span>Interactive Preview</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-xl gap-2 overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('flyers')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'flyers'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Palette className="w-4 h-4 text-amber-400" />
              <span>1. Professional Flyer Design</span>
            </button>

            <button
              onClick={() => setActiveTab('ai-image')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'ai-image'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Wand2 className="w-4 h-4 text-amber-400" />
              <span>2. Photo Editing</span>
            </button>

            <button
              onClick={() => setActiveTab('ai-content')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'ai-content'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>3. Content & Marketing</span>
            </button>
          </div>
        </div>

        {/* TAB 1: PROFESSIONAL FLYER DESIGN */}
        {activeTab === 'flyers' && (
          <div className="glass-card-blue p-6 sm:p-10 rounded-3xl border border-blue-500/30 shadow-2xl space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Service #1 Showcase</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
                  Custom Flyer Designs for 10 Local Business Types
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Click any business category below to preview tailored design themes and flyer features.
                </p>
              </div>

              <a
                href="#contact"
                className="gold-button px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 self-start md:self-auto shrink-0"
              >
                <span>Order Custom Flyer</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Flyer Categories Grid Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {FLYER_CATEGORIES.map((cat) => {
                const IconComponent = categoryIcons[cat.iconName] || Palette;
                const isSelected = selectedCategory.id === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col gap-2 ${
                      isSelected
                        ? 'bg-blue-600 border-amber-400 text-white shadow-lg shadow-blue-600/40 ring-1 ring-amber-400'
                        : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800'
                    }`}
                  >
                    <IconComponent className={`w-5 h-5 ${isSelected ? 'text-amber-300' : 'text-amber-400'}`} />
                    <span className="text-xs font-bold leading-tight line-clamp-1">{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Category Feature Display */}
            <div className="grid lg:grid-cols-12 gap-8 items-center bg-slate-900/90 p-6 rounded-2xl border border-slate-800">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
                  <span>Selected Category:</span>
                  <span className="text-white">{selectedCategory.name}</span>
                </div>

                <h4 className="text-xl font-bold text-white font-heading">
                  High-Converting Designs Tailored for {selectedCategory.name}
                </h4>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {selectedCategory.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {selectedCategory.tags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-blue-900/50 border border-blue-500/30 text-blue-300 text-xs font-semibold">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 space-y-2 text-xs text-slate-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp Status, Instagram Post & Printable A4 formats</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Includes high-contrast typography & your business phone/address</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl group">
                  <img
                    src={selectedCategory.sampleImage}
                    alt={selectedCategory.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-400">Sample Concept Preview</span>
                      <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Ready in 24 Hours</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PHOTO EDITING & ENHANCEMENT */}
        {activeTab === 'ai-image' && (
          <div className="glass-card-blue p-6 sm:p-10 rounded-3xl border border-blue-500/30 shadow-2xl space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Service #2 Interactive Tool</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
                  Photo Editing & Before/After Comparison
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Drag the interactive slider below to see how professional photo editing transforms standard photos into studio-quality marketing assets.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {['Background Removal', 'Photo Enhancement', 'Photo Restoration', 'Poster Editing'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setEditingServiceType(type)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      editingServiceType === type
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Before/After Slider Component */}
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 relative">
                <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl select-none">
                  {/* After Image (Right/Top Layer) */}
                  <img
                    src={PERSONAL_INFO.aiImageEditImage}
                    alt="Studio Enhanced Result"
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />

                  {/* Before Overlay Layer */}
                  <div
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${sliderPosition}%` }}
                  >
                    <img
                      src={PERSONAL_INFO.aiImageEditImage}
                      alt="Raw Unedited Original"
                      className="absolute inset-0 w-full h-full object-cover filter contrast-75 brightness-75 grayscale-[30%]"
                      referrerPolicy="no-referrer"
                      style={{
                        width: '100%',
                        maxWidth: 'none',
                      }}
                    />
                    <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-lg text-[11px] font-bold text-slate-300 border border-slate-700">
                      BEFORE (Raw Photo)
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 bg-amber-500/90 backdrop-blur-md px-3 py-1 rounded-lg text-[11px] font-bold text-slate-950 border border-amber-300">
                    AFTER (Studio Retouched)
                  </div>

                  {/* Slider Control Line */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-amber-400 shadow-[0_0_12px_rgba(234,179,8,0.8)] cursor-ew-resize flex items-center justify-center"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg -ml-3.5">
                      <SlidersHorizontal className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Slider Input overlay */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  />
                </div>

                <p className="text-center text-xs text-amber-400 font-semibold mt-3">
                  👈 Slide left or right to compare raw vs retouched quality 👉
                </p>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <h4 className="text-xl font-bold text-white font-heading">
                  Included Photo Editing Capabilities:
                </h4>

                <div className="space-y-3">
                  {[
                    { title: 'Background Removal & Replacement', desc: 'Isolate products or models cleanly for ad posters' },
                    { title: 'Photo Enhancement & Lighting Correction', desc: 'Boost clarity, richness, and lighting balance' },
                    { title: 'Photo Restoration', desc: 'Fix damaged, blurry, or old business photographs' },
                    { title: 'Image Resizing & Cropping', desc: 'Custom aspect ratios for Facebook, Instagram & WhatsApp' },
                    { title: 'Product Image Editing', desc: 'Clean reflections and add realistic studio shadows' },
                    { title: 'Poster Graphic Overlays', desc: 'Add badges, price tags, and contact typography' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-3">
                      <Wand2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-white">{item.title}</p>
                        <p className="text-[11px] text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CONTENT & BUSINESS MARKETING */}
        {activeTab === 'ai-content' && (
          <div className="glass-card-blue p-6 sm:p-10 rounded-3xl border border-blue-500/30 shadow-2xl space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Service #3 Content Generator</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
                  Marketing Caption & Sales Content Generator
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Test our content generator tool below to see sample promotional posts crafted for your business type.
                </p>
              </div>

              <a
                href="#contact"
                className="gold-button px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shrink-0"
              >
                <span>Request Custom Campaign</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Interactive Content Generator Container */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              
              {/* Controls */}
              <div className="lg:col-span-5 space-y-4">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Select Business Category:
                </label>
                
                <div className="grid grid-cols-1 gap-2">
                  {AI_MARKETING_PRESETS.map((preset, idx) => (
                    <button
                      key={preset.id}
                      onClick={() => setSelectedPresetIndex(idx)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                        selectedPresetIndex === idx
                          ? 'bg-blue-600 border-amber-400 text-white font-bold shadow-lg shadow-blue-600/30'
                          : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="text-xs">{preset.businessType}</span>
                      <Sparkles className={`w-4 h-4 ${selectedPresetIndex === idx ? 'text-amber-300' : 'text-slate-500'}`} />
                    </button>
                  ))}
                </div>

                {/* Optional Custom Name Input */}
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Optional: Insert Your Business Name
                  </label>
                  <input
                    type="text"
                    value={customBusinessName}
                    onChange={(e) => setCustomBusinessName(e.target.value)}
                    placeholder="e.g. Royal Savanna Kitchen"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Generated Result Output Box */}
              <div className="lg:col-span-7 bg-slate-900/95 p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-white">Generated Marketing Post</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold">
                    100% Ready to Publish
                  </span>
                </div>

                <div>
                  <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Suggested Tagline:</span>
                  <p className="text-sm font-bold text-amber-400 mt-0.5">
                    "{AI_MARKETING_PRESETS[selectedPresetIndex].tagline}"
                  </p>
                </div>

                <div>
                  <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Social Caption & Offer Copy:</span>
                  <p className="text-xs text-slate-200 leading-relaxed mt-1 p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono">
                    {customBusinessName
                      ? AI_MARKETING_PRESETS[selectedPresetIndex].caption.replace('our special', `at ${customBusinessName}, our special`)
                      : AI_MARKETING_PRESETS[selectedPresetIndex].caption}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Recommended Hashtags:</span>
                  <p className="text-xs text-blue-400 font-semibold mt-0.5">
                    {AI_MARKETING_PRESETS[selectedPresetIndex].hashtags}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() =>
                      handleCopyCaption(
                        `${AI_MARKETING_PRESETS[selectedPresetIndex].tagline}\n\n${AI_MARKETING_PRESETS[selectedPresetIndex].caption}\n\n${AI_MARKETING_PRESETS[selectedPresetIndex].hashtags}`
                      )
                    }
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 flex items-center gap-2 transition-all"
                  >
                    {copiedStatus ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-amber-400" />}
                    <span>{copiedStatus ? 'Copied to Clipboard!' : 'Copy Post Content'}</span>
                  </button>

                  <a
                    href="#contact"
                    className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <span>Get Full 30-Day Content Plan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
