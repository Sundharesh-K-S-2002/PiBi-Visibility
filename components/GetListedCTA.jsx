"use client";

import { Building2, Award, Users, TrendingUp, CheckCircle, ArrowRight, ShieldCheck } from "lucide-react";

export default function GetListedCTA({ onOpenQuoteModal }) {
  const benefits = [
    "100% Free profile creation with zero hidden maintenance fees",
    "Visibility conducts free phone interviews for your top clients",
    "Embed the official 'Visibility Leader 2026' digital trust badge on your website",
    "Get directly matched with inbound buyers requesting proposals"
  ];

  return (
    <section id="get-listed" className="py-16 sm:py-24 bg-gradient-to-b from-slate-900 to-slate-950 text-white relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-400/30 text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>For Agencies & Software Vendors</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Grow Your Pipeline by Getting Listed on{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Visibility
              </span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Join over 98,000+ top-rated service firms and software vendors who win high-intent enterprise contracts through verified social proof and market authority.
            </p>

            <div className="space-y-3 pt-2">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="bg-blue-600 hover:bg-blue-500 text-white font-black text-sm sm:text-base px-8 py-3.5 rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer active:scale-98"
              >
                <span>Get Listed for Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenQuoteModal}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl border border-slate-700 transition-colors cursor-pointer"
              >
                Explore Advertising Solutions
              </button>
            </div>
          </div>

          {/* Right Column: Visual Trust Badge Widget Preview */}
          <div className="lg:col-span-5 bg-slate-800/80 rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-2xl space-y-6">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-700 pb-3 flex items-center justify-between">
              <span>Official Visibility Award Widget</span>
              <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" /> Certified
              </span>
            </div>

            {/* Widget Card */}
            <div className="bg-white text-slate-900 rounded-2xl p-6 shadow-xl text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                <Award className="w-8 h-8 text-amber-300" />
              </div>

              <div>
                <span className="text-xs font-black uppercase tracking-widest text-blue-700">
                  Global Leaders Matrix
                </span>
                <h4 className="text-xl font-black text-slate-900 mt-1">
                  Top B2B Company 2026
                </h4>
                <div className="text-xs text-slate-500 mt-0.5">
                  Verified by Visibility Ratings
                </div>
              </div>

              <div className="pt-2 pb-1 border-y border-slate-100 flex items-center justify-center gap-2 text-sm font-bold text-slate-800">
                <span className="text-amber-500">★★★★★</span>
                <span>4.9 / 5.0 Rating</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500 font-normal">140+ Reviews</span>
              </div>

              <p className="text-xs text-slate-500 italic">
                Embed this badge directly on your homepage footer or pitch decks to boost client conversion by up to 34%.
              </p>
            </div>

            <div className="text-center text-xs text-slate-400">
              Claimed in over 85 countries by leading engineering & design agencies.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

