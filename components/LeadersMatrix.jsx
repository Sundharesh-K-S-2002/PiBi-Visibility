"use client";

import { useState } from "react";
import { 
  BarChart2, 
  HelpCircle, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Info,
  ArrowUpRight
} from "lucide-react";

export default function LeadersMatrix({ onOpenQuoteModal }) {
  const [activeSegment, setActiveSegment] = useState("leaders");

  const matrixSegments = [
    {
      id: "leaders",
      name: "Market Leaders",
      color: "border-blue-500 bg-blue-50/50",
      accent: "text-blue-700 bg-blue-100",
      description: "Exceptional ability to deliver high-complexity projects, combined with massive market presence and deep client retention.",
      companies: ["Nexus Digital Systems", "Hyperion AI Labs", "Apex Studio Global"]
    },
    {
      id: "contenders",
      name: "Market Contenders",
      color: "border-purple-500 bg-purple-50/50",
      accent: "text-purple-700 bg-purple-100",
      description: "Rapidly growing engineering depth, breakthrough technical expertise, and surging customer satisfaction scores.",
      companies: ["Vanguard Cloud", "Zenith Mobile Labs"]
    },
    {
      id: "proven",
      name: "Proven Established",
      color: "border-emerald-500 bg-emerald-50/50",
      accent: "text-emerald-700 bg-emerald-100",
      description: "Large institutional footprints and reliable project execution for enterprise procurement requirements.",
      companies: ["Kinetix Growth Agency", "Quantix Global"]
    },
    {
      id: "niche",
      name: "Niche Specialists",
      color: "border-amber-500 bg-amber-50/50",
      accent: "text-amber-700 bg-amber-100",
      description: "Ultra-focused boutique firms with rare specialized vertical skills (e.g., zero-knowledge cryptography, healthcare HL7).",
      companies: ["SynthCloud Shield", "MedTech Systems"]
    }
  ];

  return (
    <section id="matrix" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
            <BarChart2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Proprietary Market Intelligence</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            The Visibility Leaders Matrix™
          </h2>

          <p className="text-slate-600 text-base leading-relaxed">
            A comprehensive, data-backed 2x2 matrix benchmarking vendors on two core axes: 
            <strong className="text-slate-900"> Ability to Deliver</strong> vs. <strong className="text-slate-900">Market Presence</strong>.
          </p>
        </div>

        {/* Matrix Visualization Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Visual 2x2 Grid Representation (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-slate-800">
            {/* Axis labels */}
            <div className="flex justify-between items-center text-xs font-bold text-slate-400 mb-4 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-blue-400" /> Y-AXIS: Ability to Deliver
              </span>
              <span className="text-slate-500">Updated Q4 2026</span>
            </div>

            {/* 2x2 Matrix Quadrants */}
            <div className="grid grid-cols-2 gap-3 min-h-[360px] sm:min-h-[400px]">
              
              {/* Quadrant 2 (Top Left: Contenders) */}
              <div 
                onClick={() => setActiveSegment("contenders")}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  activeSegment === "contenders" 
                    ? "bg-purple-950/70 border-purple-500 ring-2 ring-purple-500/30" 
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Contenders</span>
                  <div className="text-[11px] text-slate-400 mt-1">High Ability • Growing Reach</div>
                </div>
                <div className="space-y-1.5 mt-4">
                  <div className="flex items-center gap-2 bg-slate-800/80 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-purple-400" /> Vanguard Cloud
                  </div>
                  <div className="flex items-center gap-2 bg-slate-800/80 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-purple-400" /> Zenith Mobile Labs
                  </div>
                </div>
              </div>

              {/* Quadrant 1 (Top Right: LEADERS - Premier) */}
              <div 
                onClick={() => setActiveSegment("leaders")}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
                  activeSegment === "leaders" 
                    ? "bg-blue-950/80 border-blue-400 ring-2 ring-blue-500/40 shadow-xl" 
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="absolute top-2 right-2">
                  <span className="text-[10px] font-black uppercase bg-blue-500 text-white px-2 py-0.5 rounded-full">
                    Top Tier
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-blue-300 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Market Leaders
                  </span>
                  <div className="text-[11px] text-slate-300 mt-1">Maximum Velocity & Dominance</div>
                </div>
                <div className="space-y-1.5 mt-4">
                  <div className="flex items-center gap-2 bg-blue-900/40 border border-blue-500/30 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" /> Nexus Digital Systems
                  </div>
                  <div className="flex items-center gap-2 bg-blue-900/40 border border-blue-500/30 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" /> Hyperion AI Labs
                  </div>
                  <div className="flex items-center gap-2 bg-blue-900/40 border border-blue-500/30 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" /> Apex Studio Global
                  </div>
                </div>
              </div>

              {/* Quadrant 3 (Bottom Left: Niche Specialists) */}
              <div 
                onClick={() => setActiveSegment("niche")}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  activeSegment === "niche" 
                    ? "bg-amber-950/70 border-amber-500 ring-2 ring-amber-500/30" 
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Niche Specialists</span>
                  <div className="text-[11px] text-slate-400 mt-1">Laser Domain Focus</div>
                </div>
                <div className="space-y-1.5 mt-4">
                  <div className="flex items-center gap-2 bg-slate-800/80 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-amber-400" /> SynthCloud Shield
                  </div>
                  <div className="flex items-center gap-2 bg-slate-800/80 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-amber-400" /> MedTech Systems
                  </div>
                </div>
              </div>

              {/* Quadrant 4 (Bottom Right: Proven Established) */}
              <div 
                onClick={() => setActiveSegment("proven")}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  activeSegment === "proven" 
                    ? "bg-emerald-950/70 border-emerald-500 ring-2 ring-emerald-500/30" 
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Proven Established</span>
                  <div className="text-[11px] text-slate-400 mt-1">High Scale & Footprint</div>
                </div>
                <div className="space-y-1.5 mt-4">
                  <div className="flex items-center gap-2 bg-slate-800/80 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" /> Kinetix Growth
                  </div>
                  <div className="flex items-center gap-2 bg-slate-800/80 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" /> Quantix Global
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom X Axis label */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
              <span className="text-slate-500">Low Market Presence</span>
              <span className="font-bold text-slate-300">X-AXIS: Market Presence & Brand Footprint →</span>
              <span className="text-blue-400 font-bold">High Presence</span>
            </div>
          </div>

          {/* Right Column: Explainer and Interactive Segment Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-slate-900">
                How Visibility Scores Providers
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We combine quantitative customer satisfaction surveys, qualitative 15-minute phone interviews, 
                and code/project audits into an unweighted scoring matrix.
              </p>
            </div>

            <div className="space-y-3">
              {matrixSegments.map((seg) => {
                const active = activeSegment === seg.id;
                return (
                  <div
                    key={seg.id}
                    onClick={() => setActiveSegment(seg.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      active 
                        ? `${seg.color} shadow-sm border-2` 
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-slate-900 text-sm">
                        {seg.name}
                      </span>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${seg.accent}`}>
                        {seg.companies.length} Highlighted
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {seg.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenQuoteModal}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-3 px-5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Download the 2026 Leaders Report</span>
                <ArrowUpRight className="w-4 h-4 text-blue-400" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

