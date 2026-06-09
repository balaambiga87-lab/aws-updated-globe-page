"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cloud, Zap, Stars, Box, Info, Shield,
  LayoutGrid, Rocket, Trophy, Lightbulb,
  ChevronRight, ArrowDown, ExternalLink,
  Target, GraduationCap, Flame, Sparkles, Globe,
  Search, Cpu, Database, Network, Lock, BarChart, Server, Layers, MessageSquare, Terminal, Grid2x2
} from 'lucide-react';
import GlobeScene from '@/components/Globe/GlobeScene';
import { topAwsServices, AWSService } from '@/data/services';

const CATEGORIES = [
  { id: 'Compute', icon: <Cpu />, color: '#FF9900' },
  { id: 'Storage', icon: <Box />, color: '#00A3FF' },
  { id: 'Database', icon: <Database />, color: '#9ac81bff' },
  { id: 'Networking', icon: <Network />, color: '#79B03E' },
  { id: 'Security', icon: <Lock />, color: '#BD0816' },
  { id: 'Analytics', icon: <BarChart />, color: '#257ACF' },
  { id: 'AI/ML', icon: <Stars />, color: '#9D50BB' },
  { id: 'Containers', icon: <Layers />, color: '#0073BB' },
  { id: 'DevOps', icon: <Terminal />, color: '#4B5563' },
  { id: 'Messaging', icon: <MessageSquare />, color: '#D05C00' },
];

export default function Home() {
  const [selectedService, setSelectedService] = useState<AWSService | null>(null);
  const [showIntelligence, setShowIntelligence] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    return topAwsServices.filter(s => {
      const matchesCategory = activeCategory ? s.category === activeCategory : true;
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleServiceSelect = (service: AWSService) => {
    setSelectedService(service);
    setShowIntelligence(false);
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#1A1C1E] flex flex-col font-jakarta relative overflow-hidden font-jakarta">

      <AnimatePresence mode="wait">
        {!showIntelligence ? (
          /* SECTION 1: CENTERED EXPLORER HUB (REVERTED) */
          <motion.section
            key="globe-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(15px)' }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="h-screen w-full relative overflow-hidden flex flex-col bg-[#F8F9FA]"
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,115,187,0.03)_0%,transparent_50%)]" />
            </div>

            {/* Standard Top Header */}
            <header className="absolute top-0 left-0 right-0 z-50 p-10 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-4 pointer-events-auto">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#1A1C1E] shadow-xl border border-slate-100">
                  <Cloud size={32} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-[32px] font-black tracking-tighter leading-none text-[#1A1C1E]">AWS Intelligence</h1>
                    <Shield size={22} className="text-[#0073BB]" />
                  </div>
                  <p className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-[0.55em] mt-3">Student Builders Group • Global Network</p>
                </div>
              </div>
            </header>

            <div className="flex-grow flex relative z-10 pt-32 pb-10 px-10 gap-10 h-full">

              {/* LEFT SIDEBAR: CATEGORY NAVIGATION */}
              <motion.aside
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="w-80 flex flex-col gap-4 z-20"
              >
                <div className="bg-white/70 backdrop-blur-xl border border-slate-100 rounded-[2.5rem] p-8 h-full flex flex-col shadow-sm">
                  <div className="mb-10">
                    <h3 className="text-[11px] font-black text-[#94A3B8] uppercase tracking-[0.4em] mb-3">Intelligence Domains</h3>
                    <p className="text-[13px] font-bold text-slate-500 leading-tight">Select a domain to begin deep exploration.</p>
                  </div>

                  <div className="flex flex-col gap-2 flex-grow overflow-y-auto no-scrollbar pb-10">
                    <button
                      onClick={() => setActiveCategory(null)}
                      className={`w-full p-4 rounded-2xl flex items-center justify-between transition-all text-sm font-black uppercase tracking-widest ${activeCategory === null ? 'bg-[#1A1C1E] text-white shadow-xl' : 'hover:bg-slate-50 text-slate-500'}`}
                    >
                      <div className="flex items-center gap-4">
                        <Grid2x2 size={18} /> All Domains
                      </div>
                      <span className={`text-[11px] font-black ${activeCategory === null ? 'text-white/80' : 'text-slate-500 group-hover:text-[#1A1C1E]'}`}>{topAwsServices.length}</span>
                    </button>
                    {CATEGORIES.map((cat) => {
                      const count = topAwsServices.filter(s => s.category === cat.id).length;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setActiveCategory(cat.id)}
                          className={`w-full px-6 py-4 rounded-2xl flex items-center justify-between transition-all text-sm font-black uppercase tracking-widest group ${activeCategory === cat.id ? 'bg-[#0073BB] text-white shadow-xl' : 'hover:bg-slate-50 text-slate-500'}`}
                        >
                          <div className="flex items-center gap-4 flex-1 pr-2">
                            <span className={activeCategory === cat.id ? 'text-white' : 'text-slate-400 group-hover:text-[#0073BB]'}>
                              {cat.icon && React.cloneElement(cat.icon as React.ReactElement<{ size?: number }>, { size: 18 })}
                            </span>
                            <span className="truncate">{cat.id}</span>
                          </div>
                          <span className={`text-[11px] font-black flex-shrink-0 ${activeCategory === cat.id ? 'text-white/80' : 'text-slate-500 group-hover:text-[#1A1C1E]'}`}>{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.aside>

              {/* CENTER: GLOBE ALIGNMENT */}
              <div className="flex-grow relative flex items-center justify-center">
                <div className="w-[850px] h-[850px] relative pointer-events-auto">
                  <GlobeScene services={filteredServices} onSelectService={handleServiceSelect} selectedService={selectedService} />
                </div>
              </div>

              {/* RIGHT SIDEBAR: SERVICE REGISTRY & SEARCH */}
              <motion.aside
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="w-96 flex flex-col gap-6 z-20"
              >
                <div className="bg-white/70 backdrop-blur-xl border border-slate-100 rounded-[2.5rem] p-8 h-full flex flex-col shadow-sm overflow-hidden">
                  <div className="relative mb-8">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="text"
                      placeholder="Search Intelligence..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-14 pr-6 py-5 bg-[#F8F9FA] rounded-2xl text-[13px] font-bold text-[#1A1C1E] focus:outline-none focus:ring-2 focus:ring-[#0073BB]/20 transition-all border border-slate-100"
                    />
                  </div>

                  <h3 className="text-[11px] font-black text-[#94A3B8] uppercase tracking-[0.4em] mb-6">Service Registry ({filteredServices.length})</h3>

                  <div className="flex flex-col gap-3 flex-grow overflow-y-auto no-scrollbar pb-10">
                    {filteredServices.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => handleServiceSelect(s)}
                        className={`w-full p-5 rounded-2xl border flex flex-col gap-1 text-left transition-all group ${selectedService?.id === s.id ? 'bg-[#1A1C1E] border-[#1A1C1E] shadow-xl' : 'bg-white border-slate-50 hover:border-[#0073BB]/20 hover:shadow-md'}`}
                      >
                        <p className={`text-[15px] font-black tracking-tight ${selectedService?.id === s.id ? 'text-white' : 'text-[#1A1C1E]'}`}>{s.name}</p>
                        <p className={`text-[10px] font-bold uppercase tracking-wider ${selectedService?.id === s.id ? 'text-slate-400' : 'text-[#0073BB]'}`}>{s.category}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.aside>

            </div>

            {/* Matrix Status Bar (Restored) */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <div className="px-12 py-5 bg-[#232F3E] rounded-full flex items-center gap-6 shadow-2xl pointer-events-auto">
                <Sparkles size={20} className="text-[#FF9900]" />
                <p className="text-[14px] font-black text-white/90 uppercase tracking-[0.2em] whitespace-nowrap">Matrix Intelligence Mesh Active</p>
              </div>
            </div>

            {/* SIDE MODAL (BRIEF) */}
            <AnimatePresence>
              {selectedService && !showIntelligence && (
                <ServiceBriefModal
                  service={selectedService}
                  onClose={() => setSelectedService(null)}
                  onExplore={() => setShowIntelligence(true)}
                />
              )}
            </AnimatePresence>
          </motion.section>
        ) : (
          /* SECTION 2: INTELLIGENCE HUB (MAINTAINED) */
          <motion.section
            key="intelligence-hub"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="h-screen w-full bg-[#F8F9FA] relative z-50 flex flex-col"
          >
            <nav className="w-full h-32 px-12 flex items-center justify-between border-b border-slate-100 bg-white/50 backdrop-blur-3xl fixed top-0 left-0 z-[60]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#1A1C1E] rounded-xl flex items-center justify-center text-white shadow-lg">
                  <Shield size={24} />
                </div>
                <div>
                  <h2 className="text-[22px] font-black tracking-tighter text-[#1A1C1E] leading-none">Intelligence Hub</h2>
                  <p className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-[0.4em] mt-1.5">AWS Student Builders</p>
                </div>
              </div>

              <div className="flex items-center gap-10">
                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#94A3B8]">
                  <span className="text-[#1A1C1E] border-b-2 border-[#0073BB] pb-1 cursor-pointer">Live Specification</span>
                </div>
                <button
                  onClick={() => {
                    setShowIntelligence(false);
                    setSelectedService(null);
                  }}
                  className="px-8 py-3.5 bg-[#0073BB] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-blue-100 hover:bg-[#1A1C1E] transition-all"
                >
                  <Globe size={14} /> Back to Global Explorer
                </button>
              </div>
            </nav>

            <div className="pt-32 pb-10 px-12 w-full flex flex-col items-center justify-center flex-grow overflow-hidden">
              <div className="max-w-[1400px] w-full flex flex-col items-center">
                {selectedService && (
                  <div className="w-full flex flex-col items-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center text-center mb-10"
                    >
                      <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mb-6 shadow-xl border border-slate-100">
                        <Cloud size={40} className="text-[#0073BB]" />
                      </div>
                      <h2 className="text-6xl font-black tracking-tighter mb-3 text-[#1A1C1E]">{selectedService.name}</h2>
                      <p className="text-[11px] font-black text-[#94A3B8] uppercase tracking-[0.55em]">{selectedService.category} Specification Service Hub</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-[1300px]">
                      <FeatureCard
                        icon={<Lightbulb size={28} />}
                        title={`Infrastructure Overview`}
                        content={selectedService.description}
                        gradient="bg-gradient-to-br from-[#E6F2FA] to-[#FDF4E3]"
                        delay={0.1}
                      />
                      <FeatureCard
                        icon={<Rocket size={28} />}
                        title="Functional Utility"
                        items={selectedService.whyUseIt}
                        gradient="bg-gradient-to-br from-[#E6F2FA] to-[#E7F6EC]"
                        delay={0.2}
                      />
                      <FeatureCard
                        icon={<Trophy size={28} />}
                        title="Standard Benefits"
                        items={selectedService.benefits}
                        isChecklist
                        gradient="bg-gradient-to-br from-[#E6F2FA] to-[#EDEEF0]"
                        delay={0.3}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

    </main>
  );
}

function ServiceBriefModal({ service, onClose, onExplore }: { service: AWSService, onClose: () => void, onExplore: () => void }) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: 20 }}
      className="absolute bottom-24 right-10 z-[100] w-[450px] overflow-hidden rounded-[3.5rem] shadow-[0_60px_150px_-30px_rgba(0,0,0,0.12)] border border-white"
    >
      <div className="p-12 bg-white/95 backdrop-blur-3xl h-full flex flex-col">
        <div className="flex justify-between items-start mb-10">
          <div className="w-16 h-16 bg-[#1A1C1E] rounded-2xl flex items-center justify-center text-white shadow-xl">
            <Cloud size={32} />
          </div>
          <button onClick={onClose} className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all">✕</button>
        </div>

        <h3 className="text-4xl font-black mb-2 tracking-tighter text-[#1A1C1E]">{service.name}</h3>
        <p className="text-sm font-bold text-[#0073BB] uppercase tracking-[0.3em] mb-8">{service.category} Node</p>

        <p className="text-lg text-slate-500 font-medium leading-relaxed mb-10">
          Initialize deep discovery for {service.name} mesh capabilities and architectural standards.
        </p>

        <button
          onClick={onExplore}
          className="w-full py-5 bg-[#1A1C1E] text-white rounded-2xl font-black uppercase text-[11px] tracking-widest flex items-center justify-center gap-3 hover:bg-[#0073BB] transition-all shadow-xl shadow-slate-200"
        >
          Explore Specification <ArrowDown size={14} />
        </button>
      </div>
    </motion.div>
  );
}

function FeatureCard({ icon, title, content, items, isChecklist, gradient, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`p-10 ${gradient} rounded-[3rem] border border-white hover:border-[#0073BB]/20 transition-all transform hover:-translate-y-2 shadow-sm hover:shadow-xl group flex flex-col`}
    >
      <div className="text-[#0073BB] mb-8 group-hover:scale-110 transition-transform origin-left">{icon}</div>
      <h4 className="text-[20px] font-black mb-5 tracking-tight text-[#1A1C1E]">{title}</h4>

      {content && (
        <p className="text-slate-600 text-[16px] font-medium leading-relaxed">{content}</p>
      )}

      {items && (
        <div className="flex flex-col gap-3">
          {items.map((item: string, i: number) => (
            <div key={i} className="flex items-start gap-4">
              {isChecklist ? (
                <div className="w-5 h-5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mt-1 flex-shrink-0 text-[9px]">✓</div>
              ) : (
                <div className="w-1.5 h-1.5 rounded-full bg-[#0073BB] mt-3 flex-shrink-0" />
              )}
              <p className="text-[15px] font-bold text-slate-700 leading-snug">{item}</p>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
