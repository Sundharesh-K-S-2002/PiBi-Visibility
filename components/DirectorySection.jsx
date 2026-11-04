"use client";

import { useState, useMemo } from "react";
import { 
  Building2, 
  Star, 
  ShieldCheck, 
  ExternalLink, 
  MapPin, 
  DollarSign, 
  Users, 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  Filter, 
  SlidersHorizontal,
  Bookmark,
  Award,
  Sparkles,
  MessageSquare
} from "lucide-react";
import { COMPANIES } from "../data/directoryData";

export default function DirectorySection({ 
  selectedCategory, 
  setSelectedCategory,
  onOpenQuoteModal,
  onOpenCompanyDetail
}) {
  const [searchFilter, setSearchFilter] = useState("");
  const [sortBy, setSortBy] = useState("rank");
  const [savedCompanies, setSavedCompanies] = useState([]);
  const [selectedForCompare, setSelectedForCompare] = useState([]);

  // Category mapping
  const categoryFilters = [
    { id: "all", label: "All Companies" },
    { id: "software-development", label: "Custom Software" },
    { id: "ai-machine-learning", label: "AI & ML" },
    { id: "ui-ux-design", label: "UI/UX Design" },
    { id: "cloud-devops", label: "Cloud & DevOps" },
    { id: "mobile-app-dev", label: "Mobile Apps" },
    { id: "digital-marketing", label: "SEO & Growth" },
  ];

  const toggleSave = (id) => {
    setSavedCompanies(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleCompare = (company) => {
    setSelectedForCompare(prev => {
      const exists = prev.find(c => c.id === company.id);
      if (exists) {
        return prev.filter(c => c.id !== company.id);
      } else {
        if (prev.length >= 3) {
          alert("You can compare up to 3 companies at a time.");
          return prev;
        }
        return [...prev, company];
      }
    });
  };

  // Filter and sort companies
  const filteredCompanies = useMemo(() => {
    return COMPANIES.filter((company) => {
      const matchesCategory = 
        selectedCategory === "all" || 
        company.category.toLowerCase().includes(selectedCategory.replace("-", " ").toLowerCase()) ||
        (selectedCategory === "software-development" && company.category.includes("Software")) ||
        (selectedCategory === "ai-machine-learning" && company.category.includes("AI")) ||
        (selectedCategory === "ui-ux-design" && company.category.includes("Design")) ||
        (selectedCategory === "cloud-devops" && company.category.includes("Cloud")) ||
        (selectedCategory === "mobile-app-dev" && company.category.includes("Mobile")) ||
        (selectedCategory === "digital-marketing" && company.category.includes("Marketing"));

      const matchesSearch = 
        searchFilter.trim() === "" ||
        company.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        company.tagline.toLowerCase().includes(searchFilter.toLowerCase()) ||
        company.location.toLowerCase().includes(searchFilter.toLowerCase());

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "reviews") return b.reviewCount - a.reviewCount;
      if (sortBy === "score") return b.visibilityScore - a.visibilityScore;
      return 0; // default rank order in array
    });
  }, [selectedCategory, searchFilter, sortBy]);

  return (
    <section id="companies-directory" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
              <Building2 className="w-4 h-4" />
              <span>Verified Leaders Directory</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Top Ranked B2B Companies in 2026
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mt-1.5">
              Ranked objectively through 100% verified client interviews, portfolio audits, and market delivery velocity.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Get Matched with Top 3</span>
            </button>
          </div>
        </div>

        {/* Filter and Category Tabs Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none max-w-full">
            {categoryFilters.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Quick Search & Sort dropdown */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-60">
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Filter by keyword..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-medium"
              />
              <Filter className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-slate-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs sm:text-sm font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="rank">Sort: Leader Rank</option>
                <option value="rating">Sort: Highest Rating</option>
                <option value="reviews">Sort: Most Reviews</option>
                <option value="score">Sort: Visibility Index</option>
              </select>
            </div>
          </div>
        </div>

        {/* Result Counter */}
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <div>
            Showing <span className="font-bold text-slate-800">{filteredCompanies.length}</span> top rated companies
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium text-emerald-700">All rankings refreshed for October 2026</span>
          </div>
        </div>

        {/* Company Cards Directory Grid */}
        <div className="mt-6 space-y-6">
          {filteredCompanies.map((company, index) => {
            const isSaved = savedCompanies.includes(company.id);
            const isComparing = selectedForCompare.some(c => c.id === company.id);

            return (
              <div
                key={company.id}
                className="group relative bg-white rounded-2xl border border-slate-200 hover:border-blue-400 p-6 sm:p-7 shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Company Info & Review (8 cols) */}
                  <div className="lg:col-span-8 space-y-4">
                    {/* Header Row */}
                    <div className="flex items-start gap-4">
                      {/* Logo Avatar */}
                      <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr ${company.logoColor} flex items-center justify-center text-white font-black text-xl shadow-md shrink-0`}>
                        {company.logoText}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs font-black text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                            #{index + 1} in {company.category}
                          </span>

                          <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                            <Award className="w-3.5 h-3.5 text-blue-600" />
                            {company.badge}
                          </span>

                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <h3 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                            {company.name}
                          </h3>
                        </div>

                        {/* Ratings & Clutch Verified Bar */}
                        <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm">
                          <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                            <div className="flex text-amber-500">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                            <span className="font-black text-amber-900 text-xs ml-1">
                              {company.rating}
                            </span>
                          </div>

                          <span className="font-semibold text-slate-600 text-xs">
                            ({company.reviewCount} verified client reviews)
                          </span>

                          <span className="text-slate-300 hidden sm:inline">•</span>

                          <span className="text-xs font-medium text-slate-600 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                            {company.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Tagline */}
                    <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                      {company.tagline}
                    </p>

                    {/* Focus Breakdown Bars */}
                    <div>
                      <div className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                        Core Service Distribution:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {company.servicesFocus.map((focus, i) => (
                          <div 
                            key={i} 
                            className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-700"
                          >
                            <span className="w-2 h-2 rounded-full bg-blue-600" />
                            <span className="font-bold text-slate-900">{focus.percent}%</span>
                            <span>{focus.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Clutch-style Featured Client Review Quote Card */}
                    <div className="bg-slate-50 border-l-4 border-blue-600 rounded-r-xl p-3.5 sm:p-4 text-xs sm:text-sm text-slate-700 space-y-2">
                      <div className="flex items-center gap-1.5 text-slate-600 font-semibold text-xs">
                        <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                        <span>Verified Client Feedback:</span>
                      </div>
                      <p className="italic font-normal text-slate-800">
                        &ldquo;{company.verifiedReview.quote}&rdquo;
                      </p>
                      <div className="flex flex-wrap items-center justify-between text-xs pt-1 border-t border-slate-200/60 text-slate-600">
                        <span className="font-bold text-slate-900">
                          {company.verifiedReview.clientName} <span className="font-normal text-slate-600">• {company.verifiedReview.clientRole}</span>
                        </span>
                        <span className="font-medium text-blue-700">
                          {company.verifiedReview.projectScope}
                        </span>
                      </div>
                    </div>

                    {/* Client Logos / Portfolio Pills */}
                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-[11px] font-bold text-slate-600 uppercase">Trusted by:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {company.clientLogos.map((client, i) => (
                          <span key={i} className="text-xs font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                            {client}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Key B2B Specs & Direct Actions (4 cols) */}
                  <div className="lg:col-span-4 bg-slate-50/90 rounded-2xl p-5 border border-slate-200 flex flex-col justify-between space-y-5">
                    
                    {/* Visibility Score Index */}
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-600 tracking-wider">
                          Visibility Score
                        </div>
                        <div className="text-xl font-black text-slate-900">
                          {company.visibilityScore} <span className="text-xs text-slate-600 font-medium">/ 100</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[11px] font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          Market Leader
                        </span>
                      </div>
                    </div>

                    {/* Specs Grid */}
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-600 font-medium flex items-center gap-1.5">
                          <DollarSign className="w-3.5 h-3.5 text-slate-600" /> Min. Project Size:
                        </span>
                        <span className="font-bold text-slate-900">{company.minProjectSize}</span>
                      </div>

                      <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-600 font-medium flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-600" /> Avg. Hourly Rate:
                        </span>
                        <span className="font-bold text-slate-900">{company.hourlyRate}</span>
                      </div>

                      <div className="flex items-center justify-between py-1 border-b border-slate-200/60">
                        <span className="text-slate-600 font-medium flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-slate-600" /> Employees:
                        </span>
                        <span className="font-bold text-slate-900">{company.teamSize}</span>
                      </div>

                      <div className="flex items-center justify-between py-1">
                        <span className="text-slate-600 font-medium flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-600" /> Headquarters:
                        </span>
                        <span className="font-bold text-slate-900 text-right truncate max-w-[130px]">{company.location.split(',')[0]}</span>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="space-y-2 pt-2">
                      <button
                        onClick={onOpenQuoteModal}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Request Quote / Shortlist</span>
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={company.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs py-2 px-2.5 rounded-lg border border-slate-200 transition-colors flex items-center justify-center gap-1"
                        >
                          <span>Visit Site</span>
                          <ExternalLink className="w-3 h-3 text-slate-600" />
                        </a>

                        <button
                          onClick={() => toggleCompare(company)}
                          className={`w-full font-bold text-xs py-2 px-2.5 rounded-lg border transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                            isComparing 
                              ? "bg-indigo-600 text-white border-indigo-600" 
                              : "bg-white text-slate-700 hover:bg-slate-100 border-slate-200"
                          }`}
                        >
                          <span>{isComparing ? "Comparing" : "Compare"}</span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <button
                          onClick={() => toggleSave(company.id)}
                          className={`text-xs font-semibold flex items-center gap-1 cursor-pointer ${
                            isSaved ? "text-blue-600" : "text-slate-600 hover:text-slate-800"
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-blue-600" : ""}`} />
                          <span>{isSaved ? "Saved to Shortlist" : "Save to Shortlist"}</span>
                        </button>

                        <button 
                          onClick={onOpenQuoteModal}
                          className="text-[11px] font-bold text-blue-600 hover:underline"
                        >
                          Full Profile →
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Compare Floating Bar (if items selected) */}
        {selectedForCompare.length > 0 && (
          <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-4 max-w-xl w-[92%] animate-fade-in">
            <div className="flex-1">
              <div className="text-xs font-bold text-blue-400">Comparing {selectedForCompare.length} Companies</div>
              <div className="text-sm font-semibold truncate">
                {selectedForCompare.map(c => c.name).join(" vs ")}
              </div>
            </div>

            <button
              onClick={onOpenQuoteModal}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-xl shrink-0 cursor-pointer"
            >
              Compare Specs
            </button>

            <button
              onClick={() => setSelectedForCompare([])}
              className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

