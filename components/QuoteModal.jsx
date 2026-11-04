"use client";

import { useState } from "react";
import { X, CheckCircle2, Sparkles, Building2, ShieldCheck, ArrowRight } from "lucide-react";

export default function QuoteModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [intent, setIntent] = useState("hire"); // 'hire' or 'list'
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Custom Software Development",
    budget: "$25,000 - $50,000",
    description: ""
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-slate-900 text-white p-6 sm:p-7 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visibility Concierge</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              {intent === "hire" ? "Request Verified Vendor Shortlist" : "List Your Company on Visibility"}
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              {intent === "hire" 
                ? "Get matched with 3 pre-vetted top companies within 48 hours. 100% free."
                : "Claim your profile and start gathering verified client reviews."}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">Request Received!</h4>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Thank you, <strong>{formData.name || "partner"}</strong>. One of our senior B2B analysts will review your requirements and reach out at <strong>{formData.email}</strong> within 24 hours.
              </p>
              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  Return to Directory
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Intent Toggle */}
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setIntent("hire")}
                  className={`py-2 rounded-lg transition-all cursor-pointer ${
                    intent === "hire" ? "bg-white text-blue-600 shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  I Want to Hire a Vendor
                </button>
                <button
                  type="button"
                  onClick={() => setIntent("list")}
                  className={`py-2 rounded-lg transition-all cursor-pointer ${
                    intent === "list" ? "bg-white text-blue-600 shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  I Want to List My Company
                </button>
              </div>

              {/* Name & Work Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Henderson"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Work Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-medium"
                  />
                </div>
              </div>

              {/* Company & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Company / Organization *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Primary Domain / Service</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full text-xs sm:text-sm px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-medium cursor-pointer"
                  >
                    <option>Custom Software Development</option>
                    <option>AI & Machine Learning</option>
                    <option>UI/UX Product Design</option>
                    <option>Cloud & DevOps</option>
                    <option>Mobile App Development</option>
                    <option>Digital Marketing & SEO</option>
                    <option>Cybersecurity & Compliance</option>
                  </select>
                </div>
              </div>

              {/* Budget Range (Only if hiring) */}
              {intent === "hire" && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Estimated Project Budget</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full text-xs sm:text-sm px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-medium cursor-pointer"
                  >
                    <option>$10,000 - $25,000</option>
                    <option>$25,000 - $50,000</option>
                    <option>$50,000 - $100,000</option>
                    <option>$100,000 - $250,000</option>
                    <option>$250,000+</option>
                  </select>
                </div>
              )}

              {/* Project Brief */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Brief Overview of Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your technical goals, timeline, and any specific tech stack preferences..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 font-medium resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <span>{intent === "hire" ? "Submit Matchmaking Request" : "Register Company Free"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-600 text-center mt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Strict NDA • Zero Spam • 100% Free Concierge Service</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

