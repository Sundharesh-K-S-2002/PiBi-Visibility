"use client";

import { 
  Code2, 
  Cpu, 
  Palette, 
  Smartphone, 
  Cloud, 
  TrendingUp, 
  Boxes, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import { CATEGORIES } from "../data/directoryData";

const iconMap = {
  Code2: Code2,
  Cpu: Cpu,
  Palette: Palette,
  Smartphone: Smartphone,
  Cloud: Cloud,
  TrendingUp: TrendingUp,
  Boxes: Boxes,
  ShieldCheck: ShieldCheck
};

export default function CategoryGrid({ onSelectCategory, selectedCategory }) {
  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Browse by Core Competency</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Explore Top Companies & Software Tools
            </h2>
            <p className="text-slate-600 text-base max-w-2xl mt-2">
              Select an industry domain to inspect vetted client rankings, hourly rates, verified portfolios, and software specs.
            </p>
          </div>

          <a 
            href="#companies-directory"
            className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 shrink-0 hover:underline"
          >
            <span>View All Directory Listings</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Code2;
            const isSelected = selectedCategory === cat.id;

            return (
              <div
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  const elem = document.getElementById("companies-directory");
                  if (elem) elem.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group relative bg-white rounded-2xl p-6 border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected 
                    ? "border-blue-600 ring-2 ring-blue-600/20 shadow-lg" 
                    : "border-slate-200 hover:border-blue-400 hover:shadow-xl"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl transition-colors ${
                      isSelected 
                        ? "bg-blue-600 text-white" 
                        : "bg-slate-100 text-slate-700 group-hover:bg-blue-600 group-hover:text-white"
                    }`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-700 px-2.5 py-1 rounded-full transition-colors">
                      {cat.count}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {cat.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {cat.popularSubcategories.slice(0, 3).map((sub, i) => (
                      <span 
                        key={i} 
                        className="text-[11px] font-medium bg-slate-50 text-slate-700 px-2 py-0.5 rounded border border-slate-200"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>

                  <div className="text-xs font-bold text-blue-600 flex items-center justify-between group-hover:translate-x-0.5 transition-transform">
                    <span>Explore Vetted Rankings</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

