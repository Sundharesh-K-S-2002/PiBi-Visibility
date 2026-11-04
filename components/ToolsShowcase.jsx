"use client";

import { useState } from "react";
import { 
  Wrench, 
  Star, 
  ExternalLink, 
  CheckCircle, 
  Sparkles, 
  BarChart3, 
  GitFork, 
  ShieldAlert, 
  Users, 
  Tag, 
  ArrowRight,
  Zap
} from "lucide-react";
import { SOFTWARE_TOOLS } from "../data/directoryData";

const toolIcons = {
  BarChart3: BarChart3,
  GitFork: GitFork,
  ShieldAlert: ShieldAlert,
  Users: Users
};

export default function ToolsShowcase({ onOpenQuoteModal }) {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <section id="tools-section" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
              <Wrench className="w-4 h-4" />
              <span>Clutch-Style Business Software Directory</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Top Ranked Software & Developer Tools
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mt-1.5">
              Compare enterprise SaaS platforms, developer tools, and workflow automation software with verified user feedback and transparent pricing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-indigo-100 text-indigo-800 font-bold px-3 py-1.5 rounded-full">
              4,920+ Software Tools Indexed
            </span>
          </div>
        </div>

        {/* Tools Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SOFTWARE_TOOLS.map((tool) => {
            const IconComp = toolIcons[tool.logoIcon] || Zap;

            return (
              <div 
                key={tool.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-400 p-6 sm:p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Row: Icon, Name, Badge */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${tool.logoColor} flex items-center justify-center text-white shadow-md shrink-0`}>
                        <IconComp className="w-7 h-7" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-black text-slate-900 hover:text-indigo-600 transition-colors">
                            {tool.name}
                          </h3>
                        </div>
                        <div className="text-xs font-semibold text-slate-600">
                          {tool.category}
                        </div>
                      </div>
                    </div>

                    <span className="text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-1 rounded-full shrink-0">
                      {tool.badge}
                    </span>
                  </div>

                  {/* Rating & Pricing Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-y border-slate-100 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-xs font-black text-slate-900">{tool.rating}</span>
                      <span className="text-xs text-slate-600">({tool.reviewCount} reviews)</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs">
                      <Tag className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="font-black text-slate-900">{tool.startingPrice}</span>
                      <span className="text-slate-600 text-[11px]">({tool.pricingModel})</span>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    {tool.tagline}
                  </p>

                  {/* Features List */}
                  <div className="mb-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2">
                      Key Capabilities:
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {tool.keyFeatures.map((feat, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-slate-700">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verified Review Snippet */}
                  <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-600 italic border border-slate-100">
                    &ldquo;{tool.verifiedReviewSnippet}&rdquo;
                  </div>
                </div>

                {/* Footer CTAs */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    onClick={onOpenQuoteModal}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Try Free / Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={onOpenQuoteModal}
                    className="bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs py-2.5 px-4 rounded-xl border border-slate-200 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>Full Specs</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-indigo-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black">Are You a Software or SaaS Vendor?</h3>
            <p className="text-indigo-200 text-sm max-w-xl">
              List your software tool on Visibility to reach 500,000+ monthly enterprise buyers actively evaluating tools.
            </p>
          </div>

          <button
            onClick={onOpenQuoteModal}
            className="bg-white hover:bg-indigo-50 text-indigo-900 font-extrabold text-sm px-6 py-3 rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
          >
            List Your Tool Free
          </button>
        </div>

      </div>
    </section>
  );
}

