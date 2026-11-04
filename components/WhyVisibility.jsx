"use client";

import { useState } from "react";
import { 
  PhoneCall, 
  SlidersHorizontal, 
  ShieldCheck, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle,
  HelpCircle,
  ArrowRight
} from "lucide-react";
import { WHY_VISIBILITY_POINTS, FAQS } from "../data/directoryData";

const iconMap = {
  PhoneCall: PhoneCall,
  SlidersHorizontal: SlidersHorizontal,
  ShieldCheck: ShieldCheck,
  Sparkles: Sparkles
};

export default function WhyVisibility({ onOpenQuoteModal }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="why-visibility" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>The Gold Standard of B2B Trust</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Why 500,000+ Buyers Trust Visibility Over Other Directories
          </h2>

          <p className="text-slate-600 text-base leading-relaxed">
            Selecting an engineering partner or software tool shouldn’t feel like a gamble. 
            We replaced opaque ad networks with audited, human-verified truth.
          </p>
        </div>

        {/* 4 Trust Pillars Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_VISIBILITY_POINTS.map((point, idx) => {
            const Icon = iconMap[point.icon] || ShieldCheck;

            return (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-black text-slate-900 mb-2">
                    {point.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-blue-600">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Audited Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Matchmaking Concierge Callout */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-bold border border-blue-400/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Free Concierge Matchmaking
            </div>

            <h3 className="text-2xl sm:text-3xl font-black">
              Short on Time? Let Our Senior Analysts Handpick Your Top 3 Vendors
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Skip weeks of cold outreach and vetting calls. Submit your brief, budget, and timeline, 
              and our B2B procurement advisors will introduce you to 3 pre-vetted teams with confirmed availability within 48 hours.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="bg-white hover:bg-slate-100 text-slate-900 font-black text-sm px-6 py-3 rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Request Free Matchmaking</span>
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </button>

              <span className="text-xs text-slate-300 font-medium">
                ✓ 100% Free for buyers • No obligations • NDA protected
              </span>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>Got Questions?</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div 
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-blue-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

