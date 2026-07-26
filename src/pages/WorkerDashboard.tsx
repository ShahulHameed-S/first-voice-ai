import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Search, 
  User, 
  MapPin, 
  Calendar, 
  ChevronRight,
  Mic,
  AlertCircle
} from "lucide-react";
import { Child, RiskCategory } from "../types";
import { StatusBadge } from "../components/StatusBadge";
import { getTranslation, Language } from "../utils/translations";

interface WorkerDashboardProps {
  childrenData: Child[];
  language: Language;
}

export const WorkerDashboard: React.FC<WorkerDashboardProps> = ({
  childrenData,
  language
}) => {
  const [activeWorker, setActiveWorker] = useState<string>("Meena");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterType, setFilterType] = useState<"ALL" | "ATTENTION" | "NORMAL">("ALL");

  // Get children assigned to the active worker
  const workerChildren = childrenData.filter(
    (c) => c.assignedWorker.toLowerCase() === activeWorker.toLowerCase()
  );

  // Sorting priorities: 1. Severe (SAM), 2. Needs Recheck (NEEDS_RECHECK), 3. Moderate (MAM), 4. Normal (NORMAL)
  const getRiskPriority = (status: RiskCategory) => {
    switch (status) {
      case "SAM": return 0;
      case "NEEDS_RECHECK": return 1;
      case "MAM": return 2;
      case "NORMAL": return 3;
      default: return 4;
    }
  };

  const getChildLatestDate = (child: Child): number => {
    if (!child.measurements || child.measurements.length === 0) return 0;
    return new Date(child.measurements[child.measurements.length - 1].date).getTime();
  };

  const sortedChildren = [...workerChildren].sort((a, b) => {
    const priorityA = getRiskPriority(a.currentStatus);
    const priorityB = getRiskPriority(b.currentStatus);

    if (priorityA !== priorityB) {
      return priorityA - priorityB;
    }

    // Oldest last visit first
    return getChildLatestDate(a) - getChildLatestDate(b);
  });

  // Filters: All, Attention (SAM/MAM/Recheck), Normal
  const filteredChildren = sortedChildren.filter((child) => {
    const matchesSearch = child.name.toLowerCase().includes(searchQuery.toLowerCase()) || child.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesFilter = true;
    if (filterType === "ATTENTION") {
      matchesFilter = child.currentStatus === "SAM" || child.currentStatus === "MAM" || child.currentStatus === "NEEDS_RECHECK";
    } else if (filterType === "NORMAL") {
      matchesFilter = child.currentStatus === "NORMAL";
    }

    return matchesSearch && matchesFilter;
  });

  // Calculate compact summary counts
  const totalAttentionCount = workerChildren.filter(
    (c) => c.currentStatus === "SAM" || c.currentStatus === "MAM" || c.currentStatus === "NEEDS_RECHECK"
  ).length;

  const severeCount = workerChildren.filter((c) => c.currentStatus === "SAM").length;
  const moderateCount = workerChildren.filter((c) => c.currentStatus === "MAM").length;
  const recheckCount = workerChildren.filter((c) => c.currentStatus === "NEEDS_RECHECK").length;

  const currentDateString = new Date().toLocaleDateString(language === "ta" ? "ta-IN" : "en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <div className="space-y-6 relative pb-28">
      {/* Header Info */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex justify-between items-start">
        <div>
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest block">
            {getTranslation("centreName", language)}
          </span>
          <h2 className="text-xl font-black text-slate-900 mt-0.5">
            {language === "ta" ? "வணக்கம், மீனா" : `Vanakkam, ${activeWorker}`}
          </h2>
          <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{currentDateString}</p>
        </div>
        
        {/* Simple Demo Selector */}
        <select
          value={activeWorker}
          onChange={(e) => setActiveWorker(e.target.value)}
          className="text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 cursor-pointer focus:outline-none"
        >
          <option value="Meena">Meena</option>
          <option value="Lakshmi">Lakshmi</option>
          <option value="Selvi">Selvi</option>
        </select>
      </div>

      {/* Redesigned Priority Summary Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-brand-primary shrink-0" />
          <h3 className="text-sm font-black text-slate-950">
            {language === "ta"
              ? `${totalAttentionCount} குழந்தைகள் கவனிக்கப்பட வேண்டும்`
              : `${totalAttentionCount} children need attention`}
          </h3>
        </div>

        {/* Small counts block */}
        <div className="flex gap-4 border-t border-slate-100 pt-3 text-xs font-bold">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-risk-severe" />
            <span className="text-slate-500">{language === "ta" ? "கடுமையான" : "Severe"}:</span>
            <span className="text-red-700 font-extrabold">{severeCount}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-risk-mam" />
            <span className="text-slate-500">{language === "ta" ? "மிதமான" : "Moderate"}:</span>
            <span className="text-yellow-700 font-extrabold">{moderateCount}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-risk-recheck" />
            <span className="text-slate-500">{language === "ta" ? "சரிபார்க்கவும்" : "Recheck"}:</span>
            <span className="text-orange-700 font-extrabold">{recheckCount}</span>
          </span>
        </div>
      </div>

      {/* Redesigned Child Directory Toolbar */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder={getTranslation("searchChild", language)}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-brand-primary placeholder-slate-400 shadow-2xs"
          />
        </div>

        {/* Filter Chips (All, Attention, Normal) */}
        <div className="flex gap-2 text-xs font-bold">
          <button
            onClick={() => setFilterType("ALL")}
            className={`px-4 py-2.5 rounded-full transition-all border cursor-pointer ${
              filterType === "ALL"
                ? "bg-brand-primary text-white border-brand-primary shadow-sm"
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {language === "ta" ? "அனைத்தும்" : "All"}
          </button>
          <button
            onClick={() => setFilterType("ATTENTION")}
            className={`px-4 py-2.5 rounded-full transition-all border cursor-pointer ${
              filterType === "ATTENTION"
                ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {language === "ta" ? "கவனம் தேவை" : "Attention"}
          </button>
          <button
            onClick={() => setFilterType("NORMAL")}
            className={`px-4 py-2.5 rounded-full transition-all border cursor-pointer ${
              filterType === "NORMAL"
                ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {getTranslation("NORMAL", language)}
          </button>
        </div>
      </div>

      {/* Redesigned Child List */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
        {filteredChildren.length === 0 ? (
          <div className="py-16 text-center text-slate-400">
            <User className="w-10 h-10 mx-auto opacity-35 mb-2" />
            <p className="text-sm font-semibold">{getTranslation("noChildren", language)}</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 font-bold">
            {filteredChildren.map((child) => {
              const latestMeasurement = child.measurements && child.measurements.length > 0
                ? child.measurements[child.measurements.length - 1]
                : null;
              
              const ageYears = Math.floor(child.ageMonths / 12);
              const ageRemainMonths = child.ageMonths % 12;
              const ageText = ageYears > 0 
                ? `${ageYears} ${language === "ta" ? "ஆண்டு" : "year"}${ageYears > 1 ? "s" : ""} ${ageRemainMonths > 0 ? `${ageRemainMonths} m` : ""}`
                : `${child.ageMonths} months`;

              return (
                <Link
                  key={child.id}
                  to={`/children/${child.id}`}
                  className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-left hover:bg-slate-50/50 -mx-3 px-3 rounded-xl transition-all group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Large circular avatar placeholder */}
                    <div className="w-12 h-12 rounded-full bg-brand-bg border border-slate-200 flex items-center justify-center font-black text-brand-primary text-base shrink-0 select-none">
                      {child.name.charAt(0)}
                    </div>
                    
                    <div className="min-w-0">
                      <h4 className="text-base font-extrabold text-slate-900 group-hover:text-brand-primary transition-colors leading-tight truncate">
                        {child.name}
                      </h4>
                      <p className="text-xs text-slate-500 font-semibold mt-1">
                        {ageText}
                      </p>
                      <p className="text-[10px] text-slate-400 font-bold mt-0.5 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>Last: {latestMeasurement ? latestMeasurement.date : "Never"}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <StatusBadge status={child.currentStatus} lang={language} size="sm" />
                    <ChevronRight className="w-5 h-5 text-slate-450" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Redesigned Floating Thumb-Reachable Microphone Action Button */}
      <div className="fixed bottom-22 right-4 z-40">
        <Link
          to="/worker/record"
          className="flex items-center gap-2.5 px-6 py-4 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full shadow-lg border border-brand-primary-hover shadow-brand-primary/20 hover:scale-103 active:scale-97 transition-all cursor-pointer select-none"
        >
          <Mic className="w-6 h-6 shrink-0" />
          <span className="text-base font-black tracking-wide">
            {language === "ta" ? "வருகையை பதிவு செய்" : "Record Visit"}
          </span>
        </Link>
      </div>
    </div>
  );
};
