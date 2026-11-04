"use client";

import { useState } from "react";
import { 
  Search, 
  MapPin, 
  Layers, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  TrendingUp,
  Building2,
  Users
} from "lucide-react";

export default function Hero({ onSearchSubmit, selectedCategory, setSelectedCategory }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit({ searchTerm, category: selectedCategory, location: selectedLocation });
    }
    const elem = document.getElementById("companies-directory");
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const trendingTags = [
    { label: "Custom Software", category: "software-development" },
    { label: "Generative AI", category: "ai-machine-learning" },
    { label: "UI/UX Product Design", category: "ui-ux-design" },
    { label: "Cloud & DevOps", category: "cloud-devops" },
    { label: "Mobile App Dev", category: "mobile-app-dev" },
    { label: "B2B SEO", category: "digital-marketing" }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-16 pb-24 lg:pt-24 lg:pb-32">
      {/* Background ambient glowing mesh */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl transform -translate-y-1/2" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-500 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Grid line pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "32px 32px"
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-semibold shadow-inner">
            <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
            <span>The Premier Authority for B2B Company & Software Ratings</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">
            Find the World’s Best{" "}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
              Companies & Tools
            </span>{" "}
            for Your Business
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Visibility connects 500,000+ founders, CTOs, and enterprise buyers with vetted agencies, 
            certified software platforms, and verified leaders—backed by 140,000+ phone-verified interviews.
          </p>

          {/* Clutch-Style Unified Search Bar */}
          <div className="pt-4 max-w-4xl mx-auto">
            <form 
              onSubmit={handleSubmit}
              className="bg-white p-2.5 sm:p-3 rounded-2xl sm:rounded-2xl shadow-2xl shadow-black/50 border border-slate-700/60 flex flex-col md:flex-row items-stretch gap-2.5 text-slate-900"
            >
              {/* Keyword Input */}
              <div className="flex-1 flex items-center gap-3 px-3.5 py-2.5 bg-slate-50 md:bg-transparent rounded-xl">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by company name, tool, or tech (e.g. Next.js, AI, SEO)..."
                  className="w-full bg-transparent text-sm sm:text-base font-medium text-slate-900 placeholder-slate-400 focus:outline-none"
                />
              </div>

              {/* Category Selector */}
              <div className="w-full md:w-56 flex items-center gap-2 px-3 py-2.5 bg-slate-50 md:bg-transparent border-t md:border-t-0 md:border-l border-slate-200">
                <Layers className="w-4 h-4 text-blue-600 shrink-0" />
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  <option value="software-development">Custom Software</option>
                  <option value="ai-machine-learning">AI & Machine Learning</option>
                  <option value="ui-ux-design">UI/UX Design</option>
                  <option value="cloud-devops">Cloud & DevOps</option>
                  <option value="mobile-app-dev">Mobile App Dev</option>
                  <option value="digital-marketing">SEO & Marketing</option>
                  <option value="business-software">SaaS Software Tools</option>
                  <option value="cybersecurity">Cybersecurity</option>
                </select>
              </div>

              {/* Location Selector */}
              <div className="w-full md:w-48 flex items-center gap-2 px-3 py-2.5 bg-slate-50 md:bg-transparent border-t md:border-t-0 md:border-l border-slate-200">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <select 
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer"
                >
                  <option value="all">Worldwide (Any)</option>
                  <option value="usa">United States</option>
                  <option value="uk">United Kingdom</option>
                  <option value="canada">Canada</option>
                  <option value="germany">Germany</option>
                  <option value="india">India</option>
                  <option value="remote">Fully Remote</option>
                </select>
              </div>

              {/* Search Submit Button */}
              <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base px-6 py-3 rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap active:scale-98"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Trending Quick Search Tags */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-slate-400 font-medium flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-blue-400" /> Popular:
              </span>
              {trendingTags.map((tag) => (
                <button
                  key={tag.label}
                  onClick={() => {
                    setSelectedCategory(tag.category);
                    const elem = document.getElementById("companies-directory");
                    if (elem) elem.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-slate-700 hover:border-slate-500 px-2.5 py-1 rounded-md transition-colors cursor-pointer"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clutch Trust Pillars Mini-Bar */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left border-t border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white uppercase tracking-wider">100% Phone-Verified</div>
                <div className="text-xs text-slate-400">Strict zero-fake review policy</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white uppercase tracking-wider">Unbiased Rankings</div>
                <div className="text-xs text-slate-400">Rankings based on merit, not bids</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white uppercase tracking-wider">98,000+ Companies</div>
                <div className="text-xs text-slate-400">Audited across 85+ global markets</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

