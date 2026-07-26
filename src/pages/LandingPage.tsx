import React from "react";
import { Mic, ArrowRight } from "lucide-react";
import { getTranslation, Language } from "../utils/translations";

interface LandingPageProps {
  language: Language;
  setRole: (role: "WORKER" | "SUPERVISOR" | "LANDING") => void;
  onNavigate: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  language,
  setRole,
  onNavigate
}) => {
  const handleSelectRole = (role: "WORKER" | "SUPERVISOR") => {
    setRole(role);
    if (role === "WORKER") {
      onNavigate("/worker");
    } else {
      onNavigate("/supervisor");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto py-10 px-4 flex flex-col items-center justify-center text-center space-y-8 min-h-[70vh]">
      {/* Brand Logo & Tagline */}
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 rounded-2xl bg-brand-primary flex items-center justify-center text-white shadow-lg relative mb-4">
          <Mic className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none">
          {getTranslation("appName", language)}
        </h1>
        <p className="mt-2 text-md font-bold text-brand-primary uppercase tracking-wider">
          {getTranslation("tagline", language)}
        </p>
        <p className="mt-3 text-sm text-slate-500 max-w-xs leading-relaxed font-semibold">
          {getTranslation("subTagline", language)}
        </p>
      </div>

      {/* Entry Actions */}
      <div className="flex flex-col gap-4 w-full">
        {/* Worker Entry Button */}
        <button
          onClick={() => handleSelectRole("WORKER")}
          className="w-full py-5 bg-brand-primary hover:bg-brand-primary-hover text-white text-lg font-bold rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer btn-active-state"
        >
          <span>{getTranslation("continueAsWorker", language)}</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Supervisor Entry Button */}
        <button
          onClick={() => handleSelectRole("SUPERVISOR")}
          className="w-full py-4 border-2 border-slate-350 bg-white hover:bg-slate-50 text-slate-700 text-sm font-extrabold rounded-2xl transition-all cursor-pointer btn-active-state"
        >
          {getTranslation("continueAsSupervisor", language)}
        </button>
      </div>

      {/* Bottom Notices */}
      <div className="text-[10px] text-slate-500 space-y-2 border-t border-slate-200 pt-6 w-full leading-normal">
        <p className="font-semibold text-slate-650">
          <strong>Demo Notice:</strong> {getTranslation("demoDataNotice", language)}
        </p>
        <p className="italic text-slate-400 font-medium">
          Disclaimer: {getTranslation("disclaimerText", language)} Always verify clinical findings.
        </p>
      </div>
    </div>
  );
};
