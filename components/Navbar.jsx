"use client";

import { useState } from "react";
import { 
  Building2, 
  Search, 
  ChevronDown, 
  Star, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  Menu, 
  X,
  Layers,
  Wrench,
  BarChart2,
  FileText
} from "lucide-react";

export default function Navbar({ onOpenQuoteModal, onSelectCategory }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [companiesDropdownOpen, setCompaniesDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Clutch-style Trust & Announcement Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center gap-1 bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full text-[11px] font-semibold border border-blue-500/30">
              <Sparkles className="w-3 h-3 text-blue-400" /> 2026 Directory
            </span>
            <span>Over 140,000+ verified client reviews across 98,000+ companies & tools</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-slate-300">
            <a href="#matrix" className="hover:text-white transition-colors flex items-center gap-1">
              <BarChart2 className="w-3 h-3 text-blue-400" /> Leaders Matrix
            </a>
            <a href="#why-visibility" className="hover:text-white transition-colors flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" /> Phone-Verified Method
            </a>
            <button 
              onClick={onOpenQuoteModal}
              className="text-amber-400 hover:text-amber-300 font-semibold cursor-pointer underline underline-offset-2 flex items-center gap-1"
            >
              Request Free Matchmaking <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
                <span className="text-xl font-black tracking-tighter">V</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                    Visibility
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">
                    B2B
                  </span>
                </div>
                <span className="text-[10px] text-slate-600 -mt-0.5 tracking-tight font-medium">
                  Verified Directory & Tools
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {/* Companies Menu - Emphasized per user request */}
            <div 
              className="relative"
              onMouseEnter={() => setCompaniesDropdownOpen(true)}
              onMouseLeave={() => setCompaniesDropdownOpen(false)}
            >
              <button 
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-bold text-slate-900 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200"
              >
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>Companies</span>
                <span className="bg-blue-600 text-white text-[10px] font-extrabold px-1.5 py-0.2 rounded-full">
                  Top
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${companiesDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Companies Dropdown Menu */}
              {companiesDropdownOpen && (
                <div className="absolute top-full left-0 w-84 pt-2 shadow-2xl rounded-2xl z-50">
                  <div className="bg-white rounded-2xl border border-slate-200 p-3 space-y-1">
                    <div className="px-3 py-2 text-[11px] font-bold tracking-wider text-slate-600 uppercase border-b border-slate-100 mb-1">
                      Explore Vetted Companies
                    </div>
                    <a 
                      href="#companies-directory"
                      onClick={() => onSelectCategory("software-development")}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-600">
                          Custom Software & Web Agencies
                        </div>
                        <div className="text-xs text-slate-600">14,800+ audited engineering firms</div>
                      </div>
                    </a>
                    <a 
                      href="#companies-directory"
                      onClick={() => onSelectCategory("ai-machine-learning")}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-cyan-600">
                          AI & Machine Learning Firms
                        </div>
                        <div className="text-xs text-slate-600">Top generative AI & LLM developers</div>
                      </div>
                    </a>
                    <a 
                      href="#companies-directory"
                      onClick={() => onSelectCategory("ui-ux-design")}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-purple-600">
                          UI/UX & Product Design Studios
                        </div>
                        <div className="text-xs text-slate-600">Top visual design & branding agencies</div>
                      </div>
                    </a>
                    <a 
                      href="#companies-directory"
                      onClick={() => onSelectCategory("cloud-devops")}
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left transition-colors group"
                    >
                      <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-emerald-600">
                          Cloud, DevOps & SRE Experts
                        </div>
                        <div className="text-xs text-slate-600">AWS, Azure, Kubernetes certified teams</div>
                      </div>
                    </a>
                    <div className="pt-2 border-t border-slate-100 px-3 py-1 flex items-center justify-between text-xs font-semibold text-blue-600">
                      <a href="#companies-directory" className="hover:underline flex items-center gap-1">
                        View All 98,000+ Companies <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Software & Tools Link */}
            <a 
              href="#tools-section"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <Wrench className="w-4 h-4 text-indigo-500" />
              <span>Software & Tools</span>
            </a>

            {/* Leaders Matrix Link */}
            <a 
              href="#matrix"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <BarChart2 className="w-4 h-4 text-emerald-600" />
              <span>Leaders Matrix</span>
            </a>

            {/* Client Reviews Link */}
            <a 
              href="#reviews"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>Verified Reviews</span>
            </a>

            {/* Research / Why Visibility */}
            <a 
              href="#why-visibility"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-cyan-600" />
              <span>Why Visibility</span>
            </a>
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a 
              href="#get-listed"
              className="text-xs font-semibold text-slate-700 hover:text-blue-600 px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Write a Review</span>
            </a>

            <button 
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-4 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all active:scale-98 cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              <span>Get Listed</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="space-y-1">
            <a 
              href="#companies-directory"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-lg text-slate-900 font-bold bg-blue-50 text-blue-700"
            >
              <span className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-600" /> Companies Directory
              </span>
              <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">Top</span>
            </a>
            <a 
              href="#tools-section"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 rounded-lg text-slate-700 font-medium hover:bg-slate-50"
            >
              <Wrench className="w-5 h-5 text-indigo-500" /> Software & Tools
            </a>
            <a 
              href="#matrix"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 rounded-lg text-slate-700 font-medium hover:bg-slate-50"
            >
              <BarChart2 className="w-5 h-5 text-emerald-600" /> Leaders Matrix
            </a>
            <a 
              href="#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 rounded-lg text-slate-700 font-medium hover:bg-slate-50"
            >
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" /> Verified Reviews
            </a>
            <a 
              href="#why-visibility"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 rounded-lg text-slate-700 font-medium hover:bg-slate-50"
            >
              <ShieldCheck className="w-5 h-5 text-cyan-600" /> Why Visibility
            </a>
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-center"
            >
              Get Listed / Matchmaking
            </button>
            <a 
              href="#get-listed"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 text-slate-700 font-medium border border-slate-200 rounded-lg hover:bg-slate-50"
            >
              Write a Review
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

