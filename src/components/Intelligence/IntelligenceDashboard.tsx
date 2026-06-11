"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';
import { 
  Server, Cloud, Trophy, ChevronLeft, Brain, Cpu, Database, 
  Network, ArrowUpRight, CheckCircle2, Shield, MapPin, Activity
} from 'lucide-react';
import { AWSRegionData } from '@/data/regionsData';

interface IntelligenceDashboardProps {
  region: AWSRegionData;
  onBack: () => void;
}

// 16 AWS Regions Specific Metric Data
interface RegionalSpecification {
  zones: number;
  launchYear: number;
  primaryLocation: string;
  compliance: string;
  totalServices: string;
  aimlServices: string;
  analyticsServices: string;
  networkingServices: string;
  edgeLocations: string;
  directConnect: string;
  reach: string;
  latency: string;
}

const regionalSpecs: Record<string, RegionalSpecification> = {
  "us-east-1": {
    zones: 6,
    launchYear: 2006,
    primaryLocation: "Virginia, USA",
    compliance: "FedRAMP, HIPAA, SOC, ISO",
    totalServices: "250+",
    aimlServices: "40+",
    analyticsServices: "30+",
    networkingServices: "25+",
    edgeLocations: "100+",
    directConnect: "Available",
    reach: "Global",
    latency: "Ultra-low across North America"
  },
  "us-west-2": {
    zones: 4,
    launchYear: 2011,
    primaryLocation: "Oregon, USA",
    compliance: "SOC, ISO, HIPAA",
    totalServices: "240+",
    aimlServices: "40+",
    analyticsServices: "28+",
    networkingServices: "24+",
    edgeLocations: "90+",
    directConnect: "Available",
    reach: "Americas & Asia Pacific",
    latency: "Optimized West Coast access"
  },
  "ca-central-1": {
    zones: 3,
    launchYear: 2016,
    primaryLocation: "Montreal",
    compliance: "Canadian Data Residency",
    totalServices: "200+",
    aimlServices: "25+",
    analyticsServices: "22+",
    networkingServices: "20+",
    edgeLocations: "15+",
    directConnect: "Available",
    reach: "Canada & North America",
    latency: "Optimized for Canadian users"
  },
  "eu-west-1": {
    zones: 3,
    launchYear: 2007,
    primaryLocation: "Dublin",
    compliance: "GDPR, ISO, SOC",
    totalServices: "220+",
    aimlServices: "35+",
    analyticsServices: "25+",
    networkingServices: "22+",
    edgeLocations: "30+",
    directConnect: "Available",
    reach: "Europe & Global",
    latency: "Ultra-low across Ireland and UK"
  },
  "eu-central-1": {
    zones: 3,
    launchYear: 2014,
    primaryLocation: "Frankfurt",
    compliance: "GDPR, BSI Standards",
    totalServices: "220+",
    aimlServices: "35+",
    analyticsServices: "25+",
    networkingServices: "22+",
    edgeLocations: "35+",
    directConnect: "Available",
    reach: "Central Europe",
    latency: "Sub-15ms across major EU markets"
  },
  "eu-south-1": {
    zones: 3,
    launchYear: 2020,
    primaryLocation: "Milan",
    compliance: "GDPR",
    totalServices: "190+",
    aimlServices: "25+",
    analyticsServices: "20+",
    networkingServices: "18+",
    edgeLocations: "15+",
    directConnect: "Available",
    reach: "Southern Europe",
    latency: "Optimized Mediterranean connectivity"
  },
  "eu-north-1": {
    zones: 3,
    launchYear: 2018,
    primaryLocation: "Stockholm",
    compliance: "GDPR, Nordic Standards",
    totalServices: "210+",
    aimlServices: "30+",
    analyticsServices: "22+",
    networkingServices: "20+",
    edgeLocations: "12+",
    directConnect: "Available",
    reach: "Nordic & Baltic Regions",
    latency: "Low-latency Northern Europe access"
  },
  "ap-south-1": {
    zones: 3,
    launchYear: 2016,
    primaryLocation: "Mumbai",
    compliance: "India Data Residency",
    totalServices: "220+",
    aimlServices: "35+",
    analyticsServices: "25+",
    networkingServices: "22+",
    edgeLocations: "20+",
    directConnect: "Available",
    reach: "South Asia",
    latency: "Optimized for India-wide access"
  },
  "ap-south-2": {
    zones: 3,
    launchYear: 2022,
    primaryLocation: "Hyderabad",
    compliance: "India Data Residency",
    totalServices: "200+",
    aimlServices: "30+",
    analyticsServices: "22+",
    networkingServices: "20+",
    edgeLocations: "20+",
    directConnect: "Available",
    reach: "Central & Southern India",
    latency: "Enhanced intra-country routing"
  },
  "ap-southeast-1": {
    zones: 3,
    launchYear: 2010,
    primaryLocation: "Singapore",
    compliance: "ASEAN Regulations",
    totalServices: "230+",
    aimlServices: "35+",
    analyticsServices: "25+",
    networkingServices: "22+",
    edgeLocations: "25+",
    directConnect: "Available",
    reach: "Southeast Asia",
    latency: "Regional ASEAN gateway"
  },
  "ap-southeast-2": {
    zones: 3,
    launchYear: 2012,
    primaryLocation: "Sydney",
    compliance: "Australian Government Standards",
    totalServices: "210+",
    aimlServices: "30+",
    analyticsServices: "22+",
    networkingServices: "20+",
    edgeLocations: "15+",
    directConnect: "Available",
    reach: "Australia & New Zealand",
    latency: "Low-latency Oceania access"
  },
  "ap-northeast-1": {
    zones: 4,
    launchYear: 2011,
    primaryLocation: "Tokyo",
    compliance: "Financial & Government Standards",
    totalServices: "230+",
    aimlServices: "35+",
    analyticsServices: "25+",
    networkingServices: "22+",
    edgeLocations: "20+",
    directConnect: "Available",
    reach: "East Asia",
    latency: "Ultra-low for Japan"
  },
  "ap-northeast-2": {
    zones: 4,
    launchYear: 2016,
    primaryLocation: "Seoul",
    compliance: "ISMS, Korean Standards",
    totalServices: "210+",
    aimlServices: "30+",
    analyticsServices: "22+",
    networkingServices: "20+",
    edgeLocations: "10+",
    directConnect: "Available",
    reach: "South Korea",
    latency: "Extremely low for local users"
  },
  "me-central-1": {
    zones: 3,
    launchYear: 2022,
    primaryLocation: "Abu Dhabi",
    compliance: "UAE Data Regulations",
    totalServices: "180+",
    aimlServices: "20+",
    analyticsServices: "18+",
    networkingServices: "16+",
    edgeLocations: "10+",
    directConnect: "Available",
    reach: "GCC & Middle East",
    latency: "Optimized Gulf connectivity"
  },
  "af-south-1": {
    zones: 3,
    launchYear: 2020,
    primaryLocation: "Cape Town",
    compliance: "POPIA",
    totalServices: "180+",
    aimlServices: "20+",
    analyticsServices: "18+",
    networkingServices: "16+",
    edgeLocations: "8+",
    directConnect: "Available",
    reach: "African Continent",
    latency: "Reduced Sub-Saharan latency"
  },
  "sa-east-1": {
    zones: 3,
    launchYear: 2011,
    primaryLocation: "São Paulo",
    compliance: "LGPD",
    totalServices: "200+",
    aimlServices: "25+",
    analyticsServices: "20+",
    networkingServices: "18+",
    edgeLocations: "15+",
    directConnect: "Available",
    reach: "Latin America",
    latency: "Optimized South American performance"
  }
};

// Typewriter text fade-in effect component
function TypewriterText({ text, delay = 0.2 }: { text: string; delay?: number }) {
  const [visibleText, setVisibleText] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let index = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setVisibleText((prev) => prev + text.charAt(index));
        index++;
        if (index >= text.length) {
          clearInterval(interval);
        }
      }, 30);
      return () => clearInterval(interval);
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [text, delay, isInView]);

  return <span ref={ref}>{visibleText}</span>;
}

// Spring-based number count-up animation component
function SpringNumberCounter({ value, duration = 1.2 }: { value: number; duration?: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    // Animate from 0 to value
    const controls = animate(count, value, {
      duration,
      ease: "easeOut",
    });
    return controls.stop;
  }, [value, duration, isInView]);

  useEffect(() => {
    return rounded.on("change", (latest) => {
      setDisplayValue(latest);
    });
  }, [rounded]);

  return <span ref={ref}>{displayValue}</span>;
}

// Global animate import wrapper for Framer Motion
import { animate } from 'framer-motion';

// Premium Flip Card component supporting 3D rotation, top color draw line, and circular/stat dials on back
function PremiumFlipCard({ 
  frontIcon, 
  frontTitle, 
  frontContent, 
  backContent,
  accentColor = "#0073BB",
  spinIcon = false,
  cardIndex = 0
}: { 
  frontIcon: React.ReactNode; 
  frontTitle: string; 
  frontContent: React.ReactNode; 
  backContent: React.ReactNode;
  accentColor?: string;
  spinIcon?: boolean;
  cardIndex: number;
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Staggered delay for drawing lines
  const drawDelay = 0.6 + cardIndex * 0.12;

  return (
    <div 
      className="w-full h-[290px] md:h-[310px] relative perspective-1000 cursor-pointer select-none"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full transform-style-3d relative rounded-[2rem]"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 14 }}
        whileHover={{
          y: -8,
          scale: 1.02,
          boxShadow: "0 20px 48px rgba(26, 26, 30, 0.12)",
          transition: { type: "spring", stiffness: 300, damping: 25 }
        }}
        whileTap={{
          scale: 0.97
        }}
      >
        {/* FRONT SIDE */}
        <div className="absolute inset-0 backface-hidden w-full h-full rounded-[2rem] bg-[#F5F2EE] border border-[#DDDBD6] p-7 flex flex-col justify-between shadow-sm overflow-hidden">
          {/* Drawing accent color top line */}
          <motion.div 
            className="absolute top-0 left-0 right-0 h-1" 
            style={{ backgroundColor: accentColor, transformOrigin: "left" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: drawDelay, ease: "easeOut" }}
          />
          
          <div className="flex justify-between items-center">
            {/* Spinning rounded icon box */}
            <motion.div 
              className="p-2.5 rounded-xl bg-white border border-[#DDDBD6] shadow-sm flex items-center justify-center" 
              style={{ color: accentColor }}
              initial={{ rotate: 0 }}
              animate={spinIcon ? { rotate: 360 } : {}}
              transition={{ duration: 0.7, delay: drawDelay, ease: "easeInOut" }}
            >
              {frontIcon}
            </motion.div>
            <span className="text-[8px] font-black uppercase text-[#9C9CA2] tracking-wider">Specs Front</span>
          </div>

          <div className="my-auto py-1.5">
            <h3 className="text-base font-black text-[#1A1A1E] tracking-tight mb-3.5">{frontTitle}</h3>
            {frontContent}
          </div>

          <div className="flex items-center gap-1 text-[8px] font-black uppercase tracking-wider" style={{ color: accentColor }}>
            <span>Hover / Tap to flip</span>
            <ArrowUpRight size={10} className="animate-pulse" />
          </div>
        </div>

        {/* BACK SIDE */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 w-full h-full rounded-[2rem] bg-[#F5F2EE] border border-[#DDDBD6] p-7 flex flex-col justify-between shadow-sm overflow-y-auto premium-scrollbar">
          {/* Drawing accent color top line */}
          <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: accentColor }} />
          
          <div className="flex justify-between items-center pb-2 border-b border-[#DDDBD6]/60">
            <h4 className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5" style={{ color: accentColor }}>
              {frontIcon} {frontTitle}
            </h4>
            <span className="text-[8px] font-black uppercase text-[#9C9CA2] tracking-wider">Specs Back</span>
          </div>

          <div className="flex-grow py-2.5 text-xs font-semibold text-[#68686E] leading-relaxed">
            {backContent}
          </div>

          <div className="text-[8px] text-[#9C9CA2] text-center font-bold uppercase tracking-wider pt-2 border-t border-[#DDDBD6]/40">
            AWS Region Specifications
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function IntelligenceDashboard({ region, onBack }: IntelligenceDashboardProps) {
  // Magnetic back button hook controls
  const backButtonX = useMotionValue(0);
  const backButtonY = useMotionValue(0);
  const backBtnSpringX = useSpring(backButtonX, { damping: 20, stiffness: 200 });
  const backBtnSpringY = useSpring(backButtonY, { damping: 20, stiffness: 200 });

  const handleBackButtonMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    backButtonX.set((clientX - centerX) * 0.25);
    backButtonY.set((clientY - centerY) * 0.25);
  };

  const handleBackButtonMouseLeave = () => {
    backButtonX.set(0);
    backButtonY.set(0);
  };

  // Fetch the region specification
  const spec = regionalSpecs[region.id] || regionalSpecs["us-east-1"];

  // Helper values for typewriter delays
  const isVirginia = region.id === 'us-east-1';

  return (
    <div className="relative w-full h-screen text-[#1A1A1E] font-jakarta overflow-hidden flex flex-col justify-start">
      
      {/* 1. LIGHT GRADIENT BACKGROUND */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 50% 50%, #F0EAE0 0%, #E8E8EC 100%)
            `
          }}
        />

        {/* Slow Moving Gradient Blobs */}
        <motion.div 
          className="absolute top-[-15%] left-[-15%] w-[500px] h-[500px] rounded-full bg-[#FF9900]/5 blur-[100px] pointer-events-none"
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -40, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-[-15%] right-[-15%] w-[600px] h-[600px] rounded-full bg-[#0073BB]/4 blur-[120px] pointer-events-none"
          animate={{
            x: [0, -60, 40, 0],
            y: [0, 50, -40, 0],
          }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* 2. INITIAL RADAR SCAN LINE SWEEP */}
      <motion.div
        initial={{ top: "0%", opacity: 0.8 }}
        animate={{ top: "100%", opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut", delay: 0.3 }}
        className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FF9900]/40 to-transparent pointer-events-none z-20"
      />

      {/* STAGGERED PAGE ENTRANCE WRAPPER */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.12
            }
          }
        }}
        className="w-full h-full flex flex-col justify-start relative z-10"
      >

        {/* HEADER BAR */}
        <motion.nav 
          variants={{
            hidden: { y: 60, opacity: 0 },
            visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 20 } }
          }}
          className="w-full h-20 px-12 flex items-center justify-between border-b border-[#DDDBD6] bg-[#F5F2EE]/75 backdrop-blur-xl fixed top-0 left-0 z-50 shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl border border-[#DDDBD6] flex items-center justify-center text-[#1A1A1E] shadow-sm text-lg backdrop-blur-md">
              {region.flag}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-black tracking-tight text-[#1A1A1E] leading-none flex items-center gap-2">
                  {region.name}
                  {/* Pulsing live indicator dot */}
                  <motion.span 
                    className="w-2 h-2 rounded-full bg-[#16A34A] inline-block shadow-[0_0_8px_#16A34A]"
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </h2>
                <span className="text-[8px] font-black uppercase text-[#0073BB] bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded tracking-wider">
                  {region.id.toUpperCase()}
                </span>
              </div>
              <p className="text-[7px] font-black text-[#68686E] uppercase tracking-[0.4em] mt-1">AWS Region Overview</p>
            </div>
          </div>

          {/* Magnetic Back Button */}
          <motion.button
            onClick={onBack}
            onMouseMove={handleBackButtonMouseMove}
            onMouseLeave={handleBackButtonMouseLeave}
            style={{ x: backBtnSpringX, y: backBtnSpringY }}
            whileHover={{ scale: 1.05, border: "1px solid rgba(26,26,30,0.2)" }}
            className="px-6 py-2.5 rounded-full bg-[#1A1A1E] text-[#F5F2EE] shadow-sm flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all duration-300"
          >
            <ChevronLeft size={12} /> 
            <span>Back to Explorer</span>
          </motion.button>
        </motion.nav>

        {/* HERO SECTION */}
        <div className="pt-24 pb-4 w-full flex flex-col items-center justify-center">
          
          {/* Centered region code badge with slow rotating outer dashed border */}
          <motion.div
            variants={{
              hidden: { y: 60, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 20 } }
            }}
            className="w-12 h-12 bg-white rounded-2xl border border-[#DDDBD6] flex items-center justify-center shadow-sm relative backdrop-blur-xl mb-3"
            animate={{ 
              y: [0, -10, 0],
              scale: [1, 1.04, 1]
            }}
            transition={{ 
              y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            {/* Rotating dashed border */}
            <motion.div
              className="absolute inset-[-6px] rounded-[1.2rem] border border-dashed border-[#FF9900]/40 pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <span className="text-xs font-black text-[#FF9900] tracking-wider uppercase select-none">{region.code}</span>
          </motion.div>

          {/* Large Bold Region Name */}
          <motion.h1
            variants={{
              hidden: { y: 60, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 20 } }
            }}
            className="text-3xl md:text-4xl font-black tracking-tight text-[#1A1A1E] mb-2 leading-tight"
          >
            {region.name}
          </motion.h1>

          {/* Profile badge with Sweeping radar shimmer scan line */}
          <motion.div
            variants={{
              hidden: { y: 60, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 20 } }
            }}
            className="relative flex items-center gap-1.5 border border-[#DDDBD6] bg-[#ECEAE6] px-4 py-1 rounded-full shadow-sm overflow-hidden group"
          >
            {/* Radar Sweep shimmer scan line */}
            <motion.div 
              className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 pointer-events-none"
              animate={{ left: ["-50%", "150%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.5 }}
            />
            <Shield size={10} className="text-[#0073BB]" />
            <span className="text-[7.5px] font-black text-[#68686E] uppercase tracking-[0.4em] relative z-10">
              Region Intelligence Profile
            </span>
          </motion.div>

        </div>

        {/* 3 COLUMN FLIP CARDS CONTAINER (FITS LAPTOP VIEWPORT) */}
        <div className="px-12 pb-12 w-full flex-grow flex items-center justify-center overflow-hidden">
          <div className="max-w-[1400px] w-full flex flex-col justify-center h-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-h-[350px]">
              
              {/* CARD 1 — Infrastructure Overview */}
              <motion.div
                variants={{
                  hidden: { y: 60, opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 20 } }
                }}
              >
                <PremiumFlipCard
                  cardIndex={0}
                  accentColor="#FF9900"
                  spinIcon={true}
                  frontIcon={<Server size={18} />}
                  frontTitle="Infrastructure Overview"
                  frontContent={
                    <div className="flex flex-col gap-3 text-xs font-semibold text-[#68686E]">
                      <div className="flex justify-between items-center border-b border-[#DDDBD6]/60 pb-1.5">
                        <span>Availability Zones</span>
                        <span className="text-[#1A1A1E] font-black">
                          <SpringNumberCounter value={spec.zones} />
                        </span>
                      </div>
                      <div className="flex justify-between items-center border-b border-[#DDDBD6]/60 pb-1.5">
                        <span>Launch Year</span>
                        <span className="text-[#1A1A1E] font-black">
                          <SpringNumberCounter value={spec.launchYear} duration={1} />
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Primary Location</span>
                        <span className="text-[#1A1A1E] font-black max-w-[150px] truncate">
                          <TypewriterText text={spec.primaryLocation} />
                        </span>
                      </div>
                    </div>
                  }
                  backContent={
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        {/* Circular AZ progress dial */}
                        <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                          <svg className="absolute w-full h-full transform -rotate-90">
                            <circle cx="24" cy="24" r="20" fill="transparent" stroke="#ECEAE6" strokeWidth="3.5" />
                            <motion.circle 
                              cx="24" cy="24" r="20" fill="transparent" stroke="#FF9900" strokeWidth="3.5" 
                              initial={{ strokeDasharray: "125.6", strokeDashoffset: "125.6" }}
                              animate={{ strokeDashoffset: 125.6 - (125.6 * (spec.zones / 6)) }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                            />
                          </svg>
                          <span className="text-[10px] font-black text-[#1A1A1E]">{spec.zones} AZs</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] text-[#FF9900] font-black uppercase tracking-wider">Frankfurt Region</span>
                          <span className="text-[10px] text-slate-500 font-bold leading-none mt-1">Multi-zone high availability</span>
                        </div>
                      </div>
                      <ul className="list-disc pl-4 text-[10px] text-[#68686E] flex flex-col gap-1 mt-1 font-bold">
                        <li>Data residency isolation mapping.</li>
                        <li>Compliance: {spec.compliance.split(",").slice(0, 3).join(", ")}.</li>
                        <li>High-throughput resilient layout.</li>
                      </ul>
                    </div>
                  }
                />
              </motion.div>

              {/* CARD 2 — Regional Service Coverage */}
              <motion.div
                variants={{
                  hidden: { y: 60, opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 20 } }
                }}
              >
                <PremiumFlipCard
                  cardIndex={1}
                  accentColor="#0073BB"
                  spinIcon={true}
                  frontIcon={<Cloud size={18} />}
                  frontTitle="Regional Service Coverage"
                  frontContent={
                    <div className="flex flex-col gap-3 text-xs font-semibold text-[#68686E]">
                      <div className="flex justify-between items-center border-b border-[#DDDBD6]/60 pb-1.5">
                        <span>AWS Services Available</span>
                        <span className="text-[#0073BB] font-black">{spec.totalServices}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-[#DDDBD6]/60 pb-1.5">
                        <span>AI/ML Services</span>
                        <span className="text-[#1A1A1E] font-black">{spec.aimlServices}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Analytics Services</span>
                        <span className="text-[#1A1A1E] font-black">{spec.analyticsServices}</span>
                      </div>
                    </div>
                  }
                  backContent={
                    <div className="flex flex-col gap-3">
                      <div>
                        <div className="flex justify-between text-[9px] text-slate-400 font-black uppercase tracking-wide mb-1">
                          <span>AWS Catalog Density</span>
                          <span className="text-[#0073BB]">{isVirginia ? '98%' : '85%'}</span>
                        </div>
                        {/* Horizontal service progress bar */}
                        <div className="w-full h-1.5 bg-[#ECEAE6] rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-[#0073BB] rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: isVirginia ? '98%' : '85%' }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                      <ul className="list-disc pl-4 text-[10px] text-[#68686E] flex flex-col gap-1 font-bold">
                        <li>EC2 compute nodes & EKS optimized.</li>
                        <li>SageMaker & Bedrock models available.</li>
                        <li>Database engines: Aurora, DynamoDB.</li>
                      </ul>
                    </div>
                  }
                />
              </motion.div>

              {/* CARD 3 — Global Connectivity */}
              <motion.div
                variants={{
                  hidden: { y: 60, opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 20 } }
                }}
              >
                <PremiumFlipCard
                  cardIndex={2}
                  accentColor="#0073BB"
                  spinIcon={true}
                  frontIcon={<Network size={18} />}
                  frontTitle="Global Connectivity"
                  frontContent={
                    <div className="flex flex-col gap-3 text-xs font-semibold text-[#68686E]">
                      <div className="flex justify-between items-center border-b border-[#DDDBD6]/60 pb-1.5">
                        <span>Edge locations</span>
                        <span className="text-[#1A1A1E] font-black">{spec.edgeLocations}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-[#DDDBD6]/60 pb-1.5">
                        <span>Direct Connect</span>
                        <span className="text-[#16A34A] font-black flex items-center gap-0.5">
                          <CheckCircle2 size={10} /> {spec.directConnect}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Regional reach</span>
                        <span className="text-[#1A1A1E] font-black max-w-[150px] truncate">
                          <TypewriterText text={spec.reach} />
                        </span>
                      </div>
                    </div>
                  }
                  backContent={
                    <div className="flex flex-col gap-3">
                      <div className="p-2 rounded-xl bg-blue-500/5 border border-blue-500/10 flex flex-col gap-0.5">
                        <span className="text-[9px] text-[#0073BB] font-black uppercase tracking-wider">Latency Benefits</span>
                        <p className="text-[11px] text-[#1A1A1E] leading-normal font-semibold">{spec.latency}</p>
                      </div>
                      <ul className="list-disc pl-4 text-[10px] text-[#68686E] flex flex-col gap-1 font-bold">
                        <li>Sub-15ms enterprise routing.</li>
                        <li>High-capacity subsea redundant fiber paths.</li>
                        <li>CDN Edge caching optimization.</li>
                      </ul>
                    </div>
                  }
                />
              </motion.div>

            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
