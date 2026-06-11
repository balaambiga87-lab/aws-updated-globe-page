"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cloud, Shield, ChevronRight, ArrowDown, Sparkles, Globe,
  Search, Server, Trophy, LayoutGrid, CheckCircle2, ChevronLeft
} from 'lucide-react';
import GlobeScene from '@/components/Globe/GlobeScene';
import { awsRegionsData, AWSRegionData } from '@/data/regionsData';

interface SidebarCategory {
  id: string;
  name: string;
  flag: string;
  regionIds: string[];
}

const sidebarCategories: SidebarCategory[] = [
  { id: "north-america", name: "US North America", flag: "🇺🇸", regionIds: ["us-east-1", "us-west-2"] },
  { id: "europe", name: "Europe", flag: "🇪🇺", regionIds: ["eu-west-1", "eu-central-1"] },
  { id: "india", name: "India", flag: "🇮🇳", regionIds: ["ap-south-1", "ap-south-2"] },
  { id: "singapore", name: "Asia Pacific", flag: "🇸🇬", regionIds: ["ap-southeast-1"] },
  { id: "japan", name: "Japan", flag: "🇯🇵", regionIds: ["ap-northeast-1"] },
  { id: "korea", name: "Korea", flag: "🇰🇷", regionIds: ["ap-northeast-2"] },
  { id: "middle-east", name: "Middle East", flag: "🇦🇪", regionIds: ["me-central-1"] },
  { id: "africa", name: "Africa", flag: "🇿🇦", regionIds: ["af-south-1"] },
  { id: "south-america", name: "South America", flag: "🇧🇷", regionIds: ["sa-east-1"] },
  { id: "australia", name: "Australia", flag: "🇦🇺", regionIds: ["ap-southeast-2"] },
];

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<AWSRegionData | null>(null);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [showIntelligence, setShowIntelligence] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  React.useEffect(() => {
    // Clear any stale details state from browser history on load/refresh
    if (typeof window !== 'undefined' && window.history) {
      window.history.replaceState({ view: 'globe' }, '');
    }

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state;
      if (!state || state.view !== 'details') {
        setShowIntelligence(false);
        setSelectedRegion(null);
        setExpandedCategory(null);
      } else if (state.view === 'details') {
        setShowIntelligence(true);
        if (state.regionId) {
          const region = awsRegionsData.find(r => r.id === state.regionId);
          if (region) {
            setSelectedRegion(region);
            setExpandedCategory(region.categoryId);
          }
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Only show markers for regions listed in sidebar (geographically accurate placement)
  const visibleRegionIds = useMemo(() =>
    new Set(sidebarCategories.flatMap(cat => cat.regionIds))
  , []);

  // Filter regions based on search query (name, services, or description)
  const filteredRegions = useMemo(() => {
    return awsRegionsData.filter(r => {
      const matchesSearch = 
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.services.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        r.infrastructure.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [searchQuery]);

  const handleRegionSelect = (region: AWSRegionData) => {
    setSelectedRegion(region);
    setExpandedCategory(region.categoryId);
    setShowIntelligence(false);
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#1A1C1E] flex flex-col font-jakarta relative overflow-hidden">
      
      <AnimatePresence mode="wait">
        {!showIntelligence ? (
          /* SECTION 1: CENTERED EXPLORER HUB */
          <motion.section
            key="globe-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(15px)' }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="h-screen w-full relative overflow-hidden flex flex-col bg-[#F8F9FA]"
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(190,227,237,0.15)_0%,transparent_60%)]" />
            </div>

            {/* Top Header */}
            <header className="absolute top-0 left-0 right-0 z-50 p-10 flex items-center justify-between pointer-events-none">
              <div className="flex items-center gap-4 pointer-events-auto">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#1A1C1E] shadow-xl border border-slate-100/80">
                  <Cloud size={30} className="text-[#0073BB]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-[32px] font-black tracking-tighter leading-none text-[#1A1C1E]">AWS Region Intelligence</h1>
                    <Shield size={20} className="text-[#0073BB]" />
                  </div>
                  <p className="text-[10px] font-black text-[#94A3B8] uppercase tracking-[0.55em] mt-3">Student Builders Group • Global Presence Mesh</p>
                </div>
              </div>
            </header>

            <div className="flex-grow flex relative z-10 pt-32 pb-10 px-10 gap-8 h-full">

              {/* LEFT SIDEBAR: REGION NAVIGATION */}
              <motion.aside
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="w-80 flex flex-col gap-4 z-20"
              >
                <div className="bg-white/70 backdrop-blur-xl border border-slate-100 rounded-[2.5rem] p-8 h-full flex flex-col shadow-sm">
                  <div className="mb-6">
                    <h3 className="text-[11px] font-black text-[#94A3B8] uppercase tracking-[0.4em] mb-3">Global Regions</h3>
                    <p className="text-[13px] font-bold text-slate-500 leading-tight">Select an AWS Region node to begin exploration.</p>
                  </div>

                  <div className="flex flex-col gap-2 flex-grow overflow-y-auto premium-scrollbar pb-10">
                    {sidebarCategories.map((cat) => {
                      const isExpanded = expandedCategory === cat.id;
                      const hasActiveChild = cat.regionIds.includes(selectedRegion?.id || '');

                      return (
                        <div key={cat.id} className="flex flex-col gap-1">
                          <button
                            onClick={() => {
                              const nextExpanded = isExpanded ? null : cat.id;
                              setExpandedCategory(nextExpanded);
                              if (nextExpanded) {
                                // Select first region of this category if switching to it
                                const firstRegion = awsRegionsData.find(r => r.id === cat.regionIds[0]);
                                if (firstRegion) {
                                  handleRegionSelect(firstRegion);
                                }
                              }
                            }}
                            className={`w-full px-5 py-4 rounded-2xl flex items-center justify-between transition-all text-xs font-black uppercase tracking-wider text-left group ${hasActiveChild ? 'bg-[#1A1C1E] text-white shadow-md' : 'hover:bg-slate-100/50 text-slate-600'}`}
                          >
                            <div className="flex items-center gap-3 truncate">
                              <span className="text-base flex-shrink-0">{cat.flag}</span>
                              <span className="truncate">{cat.name}</span>
                            </div>
                            <ChevronRight size={12} className={`flex-shrink-0 transition-transform ${isExpanded ? 'rotate-90 text-current' : 'text-slate-400 group-hover:translate-x-1'}`} />
                          </button>

                          {/* Render sub-regions if expanded */}
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="pl-6 flex flex-col gap-1 overflow-hidden"
                              >
                                {cat.regionIds.map((rId) => {
                                  const r = awsRegionsData.find(region => region.id === rId);
                                  if (!r) return null;
                                  const isSubSelected = selectedRegion?.id === r.id;

                                  return (
                                    <button
                                      key={r.id}
                                      onClick={() => handleRegionSelect(r)}
                                      className={`w-full px-4 py-2.5 rounded-xl text-[11px] font-bold tracking-tight text-left transition-all flex items-center justify-between ${isSubSelected ? 'bg-[#0073BB]/10 text-[#0073BB] font-black' : 'text-slate-500 hover:bg-slate-50'}`}
                                    >
                                      <span>{r.name}</span>
                                      {isSubSelected && <div className="w-1.5 h-1.5 rounded-full bg-[#0073BB]" />}
                                    </button>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.aside>

              {/* CENTER: GLOBE ALIGNMENT */}
              <div className="flex-grow relative flex items-center justify-center">
                <div className="w-[850px] h-[850px] relative pointer-events-auto">
                  <GlobeScene 
                    regions={awsRegionsData.filter(r => visibleRegionIds.has(r.id))}
                    onSelectRegion={handleRegionSelect} 
                    selectedRegion={selectedRegion} 
                  />
                </div>
              </div>
            </div>

            {/* Bottom Status Bar */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <div className="px-12 py-5 bg-[#232F3E] rounded-full flex items-center gap-6 shadow-2xl pointer-events-auto">
                <Sparkles size={18} className="text-[#FF9900]" />
                <p className="text-[13px] font-black text-white/90 uppercase tracking-[0.2em] whitespace-nowrap">AWS Region Intelligence Mesh Active</p>
              </div>
            </div>

            {/* FLOATING BRIEF MODAL */}
            <AnimatePresence>
              {selectedRegion && !showIntelligence && (
                <RegionBriefModal
                  region={selectedRegion}
                  onClose={() => setSelectedRegion(null)}
                  onExplore={() => {
                    window.history.pushState({ view: 'details', regionId: selectedRegion.id }, '');
                    setShowIntelligence(true);
                  }}
                />
              )}
            </AnimatePresence>
          </motion.section>
        ) : (
          /* SECTION 2: INTELLIGENCE HUB (DETAILS VIEW) */
          <motion.section
            key="intelligence-hub"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="h-screen w-full bg-[#F8F9FA] relative z-50 flex flex-col"
          >
            <nav className="w-full h-32 px-12 flex items-center justify-between border-b border-slate-100 bg-white/50 backdrop-blur-3xl fixed top-0 left-0 z-[60]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#1A1C1E] rounded-xl flex items-center justify-center text-white shadow-lg text-xl">
                  {selectedRegion?.flag}
                </div>
                <div>
                  <h2 className="text-[22px] font-black tracking-tighter text-[#1A1C1E] leading-none">{selectedRegion?.name}</h2>
                  <p className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-[0.4em] mt-1.5">AWS Region Overview</p>
                </div>
              </div>

              <div className="flex items-center gap-10">
                <button
                  onClick={() => {
                    window.history.back();
                  }}
                  className="px-8 py-3.5 bg-[#0073BB] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-blue-100 hover:bg-[#1A1C1E] transition-all"
                >
                  <ChevronLeft size={14} /> Back to Global Explorer
                </button>
              </div>
            </nav>

            <div className="pt-32 pb-10 px-12 w-full flex flex-col items-center justify-center flex-grow overflow-hidden">
              <div className="max-w-[1400px] w-full flex flex-col items-center">
                {selectedRegion && (
                  <div className="w-full flex flex-col items-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center text-center mb-12"
                    >
                      <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mb-6 shadow-xl border border-slate-100 text-3xl">
                        {selectedRegion.flag}
                      </div>
                      <h2 className="text-6xl font-black tracking-tighter mb-3 text-[#1A1C1E]">{selectedRegion.name}</h2>
                      <p className="text-[11px] font-black text-[#94A3B8] uppercase tracking-[0.55em]">Regional Operations & Capability Spec</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-[1300px]">
                      <FeatureCard
                        icon={<Server size={28} />}
                        title="Infrastructure Presence"
                        content={selectedRegion.infrastructure}
                        gradient="bg-gradient-to-br from-[#E6F2FA] to-[#FDF4E3]"
                        delay={0.1}
                      />
                      <FeatureCard
                        icon={<Cloud size={28} />}
                        title="Services Delivered"
                        items={selectedRegion.services}
                        gradient="bg-gradient-to-br from-[#E6F2FA] to-[#E7F6EC]"
                        delay={0.2}
                      />
                      <FeatureCard
                        icon={<Trophy size={28} />}
                        title="Key Benefits"
                        items={selectedRegion.benefits}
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

function RegionBriefModal({ region, onClose, onExplore }: { region: AWSRegionData, onClose: () => void, onExplore: () => void }) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: 20 }}
      className="absolute bottom-24 right-10 z-[100] w-[420px] overflow-hidden rounded-[3.5rem] shadow-[0_60px_150px_-30px_rgba(0,0,0,0.12)] border border-white"
    >
      <div className="p-10 bg-white/95 backdrop-blur-3xl h-full flex flex-col">
        <div className="flex justify-between items-start mb-8">
          <div className="w-14 h-14 bg-[#1A1C1E] rounded-2xl flex items-center justify-center text-white shadow-xl text-2xl">
            {region.flag}
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all">✕</button>
        </div>

        <h3 className="text-3xl font-black mb-2 tracking-tighter text-[#1A1C1E]">{region.name}</h3>
        <p className="text-xs font-bold text-[#0073BB] uppercase tracking-[0.3em] mb-6">AWS Infrastructure Region</p>

        <p className="text-[14px] text-slate-500 font-bold leading-relaxed mb-8">
          {region.infrastructure}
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
        <p className="text-slate-600 text-[15px] font-semibold leading-relaxed">{content}</p>
      )}

      {items && (
        <div className="flex flex-col gap-3">
          {items.map((item: string, i: number) => (
            <div key={i} className="flex items-start gap-4">
              {isChecklist ? (
                <div className="w-5 h-5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mt-1 flex-shrink-0 text-[9px] font-bold">✓</div>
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

