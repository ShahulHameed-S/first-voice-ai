import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  BookOpen, 
  Globe, 
  PlayCircle, 
  RotateCcw, 
  LogOut, 
  Shield, 
  ChevronRight,
  Info
} from "lucide-react";
import { getTranslation, Language } from "../utils/translations";
import { ConfirmationModal } from "../components/ConfirmationModal";

interface MorePageProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  role: "WORKER" | "SUPERVISOR" | "LANDING";
  setRole: (role: "WORKER" | "SUPERVISOR" | "LANDING") => void;
  onReset: () => void;
  onShowToast: (msg: string, type: "success" | "error" | "info") => void;
}

export const MorePage: React.FC<MorePageProps> = ({
  language,
  setLanguage,
  role,
  setRole,
  onReset,
  onShowToast
}) => {
  const navigate = useNavigate();
  const [isResetOpen, setIsResetOpen] = useState(false);

  const handleRoleSwitch = () => {
    setRole("LANDING");
    navigate("/");
  };

  const handleResetConfirm = () => {
    onReset();
    setIsResetOpen(false);
    navigate("/");
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div>
        <h2 className="text-xl font-bold text-slate-900 leading-tight">
          {language === "ta" ? "கூடுதல் அமைப்புகள்" : "More Options"}
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          {language === "ta" ? "அமைப்புகள் மற்றும் விளக்க வழிகாட்டி." : "System settings and information."}
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs divide-y divide-slate-100 font-bold">
        {/* 1. How It Works */}
        <Link 
          to="/how-it-works"
          className="flex items-center justify-between p-4 hover:bg-slate-50 text-slate-700 transition-colors btn-active-state"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-slate-800">{getTranslation("howItWorks", language)}</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </Link>

        {/* 2. Language Toggle */}
        <button
          onClick={() => {
            const nextLang = language === "en" ? "ta" : "en";
            setLanguage(nextLang);
            onShowToast(nextLang === "ta" ? "மொழியைத் தமிழாக மாற்றப்பட்டது" : "Language switched to English", "info");
          }}
          className="w-full flex items-center justify-between p-4 hover:bg-slate-50 text-left text-slate-700 transition-colors cursor-pointer btn-active-state"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-800 rounded-xl">
              <Globe className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-800">
                {language === "ta" ? "மொழியை மாற்றவும்" : "Change Language"}
              </span>
              <span className="text-[10px] text-slate-400 font-bold mt-0.5">
                {language === "en" ? "Active: English" : "நிலை: தமிழ்"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-brand-primary font-bold">
            <span>{language === "en" ? "தமிழ்" : "English"}</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </div>
        </button>

        {/* 3. Switch Role */}
        <button
          onClick={handleRoleSwitch}
          className="w-full flex items-center justify-between p-4 hover:bg-slate-50 text-left text-slate-700 transition-colors cursor-pointer btn-active-state"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 text-purple-800 rounded-xl">
              <LogOut className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-800">{getTranslation("switchRole", language)}</span>
              <span className="text-[10px] text-slate-400 font-bold mt-0.5">
                Current: {role === "WORKER" ? "Anganwadi Worker" : "Supervisor"}
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>

        {/* 4. Reset Demo Data */}
        <button
          onClick={() => setIsResetOpen(true)}
          className="w-full flex items-center justify-between p-4 hover:bg-slate-50 text-left text-slate-700 transition-colors cursor-pointer btn-active-state"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-50 text-rose-800 rounded-xl">
              <RotateCcw className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-rose-800">{getTranslation("resetData", language)}</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Safety Disclaimer Card */}
      <div className="bg-amber-50 border border-amber-250 p-4 rounded-2xl flex gap-3">
        <Shield className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 leading-normal font-semibold">
          <p className="font-bold">Medical Disclaimer</p>
          <p className="mt-1">
            {getTranslation("disclaimerText", language)} This prototype is designed for demonstration and preliminary risk screening only. Always consult medical staff for clinical assessments.
          </p>
        </div>
      </div>

      <ConfirmationModal
        isOpen={isResetOpen}
        title={getTranslation("resetConfirmTitle", language)}
        message={getTranslation("resetConfirmMsg", language)}
        confirmText={getTranslation("confirm", language)}
        cancelText={getTranslation("cancel", language)}
        onConfirm={handleResetConfirm}
        onCancel={() => setIsResetOpen(false)}
        isDangerous={true}
      />
    </div>
  );
};
