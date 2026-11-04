import { Award, Star, Users, CheckCircle, Shield, Briefcase } from "lucide-react";
import { TRUST_STATS } from "../data/directoryData";

export default function TrustBar() {
  const brandLogos = [
    { name: "Microsoft", label: "Enterprise Buyer" },
    { name: "Shopify", label: "Partner Network" },
    { name: "Stripe", label: "Fintech Leader" },
    { name: "Salesforce", label: "AppExchange" },
    { name: "HubSpot", label: "Ecosystem" },
    { name: "Atlassian", label: "Verified Buyer" },
  ];

  return (
    <div className="bg-white border-b border-slate-200 py-10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pb-10 border-b border-slate-100">
          {TRUST_STATS.map((stat, idx) => (
            <div key={idx} className="flex flex-col text-center sm:text-left">
              <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {stat.value}
              </span>
              <span className="text-sm font-bold text-blue-600 mt-1">
                {stat.label}
              </span>
              <span className="text-xs text-slate-600 mt-0.5">
                {stat.subtext}
              </span>
            </div>
          ))}
        </div>

        {/* Enterprise Trusted By Banner */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-600 shrink-0 text-center md:text-left">
            Trusted by Procurement & Engineering Leaders At:
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-6 sm:gap-10">
            {brandLogos.map((brand, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                <span className="font-extrabold text-sm sm:text-base text-slate-800 tracking-tight">
                  {brand.name}
                </span>
                <span className="text-[10px] bg-slate-100 text-slate-700 px-1 rounded font-medium hidden sm:inline-block">
                  {brand.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

