import React from "react";
import { ShieldCheck, Leaf, Sprout, ShieldAlert, Award } from "lucide-react";

interface TrustBadgeProps {
  compact?: boolean;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({ compact = false }) => {
  const badges = [
    {
      icon: <img src="/fssai.png" alt="FSSAI Logo" className="w-15 h-14 object-contain" />,
      title: "FSSAI Licensed",
      desc: "Licensed No: 20124987654321",
    },
    {
      icon: <img src="/msme.png" alt="MSME Logo" className="w-15 h-14 object-contain" />,
      title: "MSME Registered",
      desc: "Govt of India Certified",
    },
    {
      icon: <img src="/100-organic.png" alt="100% Organic Logo" className="w-15 h-14 object-contain" />,
      title: "100% Organic",
      desc: "100% clean, pure water growing",
    },
    {
      icon: <Sprout className="w-14 h-14 text-brand-primary" />,
      title: "Soil-Free Cultivation",
      desc: "Hygenic indoor hydroponics",
    },
  ];

  if (compact) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-brand-textDark py-2 bg-brand-secondaryLight/20 rounded-full px-6 border border-brand-secondary/10">
        <span className="flex items-center gap-1.5">
          <img src="/fssai.png" alt="FSSAI" className="h-10 object-contain" /> <span className="hidden sm:inline">FSSAI certified</span>
        </span>
        <span className="h-4 w-px bg-slate-300 self-center hidden sm:inline"></span>
        <span className="flex items-center gap-1.5">
          <img src="/msme.png" alt="MSME" className="h-10 object-contain" /> <span className="hidden sm:inline">MSME Registered</span>
        </span>
        <span className="h-4 w-px bg-slate-300 self-center hidden sm:inline"></span>
        <span className="flex items-center gap-1">
          <img src="/100-organic.png" alt="100% Organic" className="h-12 object-contain" /> <span className="hidden sm:inline">100% Organic</span>
        </span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 md:grid-cols-4 gap-4 w-full">
      {badges.map((badge, idx) => (
        <div
          key={idx}
          className={`${idx === 3 ? "hidden md:flex" : "flex"} flex-col items-center text-center p-2 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-brand-secondary/30 transition-all duration-300 hover:shadow-md`}
        >
          <div className="p-1 bg-brand-bg rounded-xl mb-1 sm:mb-2 border border-slate-50">
            {badge.icon}
          </div>
          <h4 className="font-heading text-xs sm:text-sm font-bold text-brand-textDark hidden sm:block">
            {badge.title}
          </h4>
          <p className="text-[10px] sm:text-xs text-brand-textLight mt-1 hidden sm:block">{badge.desc}</p>
        </div>
      ))}
    </div>
  );
};
export default TrustBadge;
