"use client";

import { Star, ShieldCheck, Quote, Building2, CheckCircle, ArrowRight } from "lucide-react";

export default function ReviewTestimonials({ onOpenQuoteModal }) {
  const reviews = [
    {
      companyReviewed: "Nexus Digital Systems",
      score: 5.0,
      verifiedDate: "Verified Oct 14, 2026",
      headline: "Delivered Our High-Frequency Trading Core 3 Weeks Ahead of Schedule",
      reviewer: "Alexander Wright",
      role: "VP of Engineering, QuantStream FinTech",
      projectCost: "$320,000",
      projectLength: "7 Months",
      category: "Custom Software Development",
      quote: "Visibility's review process was thorough—they actually called me and spent 15 minutes asking about sprint velocity, communication, and code quality. Nexus proved to be the most disciplined engineering team we've ever contracted.",
      impressiveTrait: "Architectural depth & zero production bugs in initial deployment."
    },
    {
      companyReviewed: "Apex Studio Global",
      score: 4.9,
      verifiedDate: "Verified Oct 02, 2026",
      headline: "Surged In-App Conversion by 72% via Complete Design System",
      reviewer: "Charlotte Morales",
      role: "Head of Product, NovaPay Global",
      projectCost: "$145,000",
      projectLength: "4 Months",
      category: "UI/UX & Design Systems",
      quote: "We spent 2 months interviewing agencies before using Visibility's Leaders Matrix to pick Apex. The match was spot-on. They didn't just design screens; they rebuilt our customer onboarding journey from ground zero.",
      impressiveTrait: "Deep psychological understanding of user onboarding friction."
    },
    {
      companyReviewed: "Hyperion AI Labs",
      score: 5.0,
      verifiedDate: "Verified Sep 28, 2026",
      headline: "Deployed Autonomous LLM Agents Handling 120k Monthly Customer Inquiries",
      reviewer: "Siddharth Mehta",
      role: "Chief Technology Officer, Helix Healthcare",
      projectCost: "$280,000",
      projectLength: "5 Months",
      category: "Generative AI & LLM Systems",
      quote: "Finding an agency that truly understands vector databases and model fine-tuning without fluff was almost impossible until we found Hyperion on Visibility. The verified client badge gave our executive board total confidence.",
      impressiveTrait: "Zero hallucination guardrails and HIPAA compliance."
    }
  ];

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>Full Unfiltered Transcripts</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Verified Client Review Spotlights
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mt-1.5">
              Read in-depth transcripts conducted by Visibility phone analysts. Verified project budgets, real client roles, and unbiased deliverables audits.
            </p>
          </div>

          <a 
            href="#companies-directory"
            className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 shrink-0 hover:underline"
          >
            <span>Browse All 140,000+ Reviews</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Reviews 3-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div 
              key={idx}
              className="bg-slate-50/70 rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-blue-400 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header Rating & Verification */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="font-black text-slate-900 text-sm">{rev.score.toFixed(1)}</span>
                  </div>

                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" /> Phone-Verified
                  </span>
                </div>

                {/* Company Reviewed */}
                <div className="flex items-center gap-2 text-xs font-bold text-blue-700">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Review for {rev.companyReviewed}</span>
                </div>

                {/* Headline */}
                <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                  &ldquo;{rev.headline}&rdquo;
                </h3>

                {/* Body Quote */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  {rev.quote}
                </p>

                {/* Most Impressive Callout */}
                <div className="bg-white rounded-xl p-3 border border-slate-200/80 text-xs">
                  <span className="font-bold text-slate-900 block mb-0.5">Most Impressive Trait:</span>
                  <span className="text-slate-600">{rev.impressiveTrait}</span>
                </div>
              </div>

              {/* Reviewer & Project Metadata Footer */}
              <div className="mt-6 pt-4 border-t border-slate-200 space-y-2 text-xs">
                <div>
                  <div className="font-extrabold text-slate-900">{rev.reviewer}</div>
                  <div className="text-slate-500">{rev.role}</div>
                </div>

                <div className="flex items-center justify-between text-slate-500 pt-1 border-t border-slate-100">
                  <span>Budget: <strong className="text-slate-800">{rev.projectCost}</strong></span>
                  <span>Timeline: <strong className="text-slate-800">{rev.projectLength}</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

