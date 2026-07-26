import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Mic, 
  Home, 
  Users, 
  MoreHorizontal, 
  BookOpen, 
  LogOut, 
  Cloud, 
  CloudOff, 
  Globe, 
  PlayCircle, 
  RotateCcw,
  Menu,
  X,
  Shield,
  Activity,
  CheckCircle,
  RefreshCw,
  Clock,
  Wifi,
  WifiOff
} from "lucide-react";
import { getTranslation, Language } from "../utils/translations";
import { DemoGuide } from "./DemoGuide";
import { ConfirmationModal } from "./ConfirmationModal";

interface AppLayoutProps {
  children: React.ReactNode;
  language: Language;
  setLanguage: (lang: Language) => void;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  role: "WORKER" | "SUPERVISOR" | "LANDING";
  setRole: (role: "WORKER" | "SUPERVISOR" | "LANDING") => void;
  pendingSyncCount: number;
  onSync: () => void;
  onReset: () => void;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  language,
  setLanguage,
  isOffline,
  setIsOffline,
  role,
  setRole,
  pendingSyncCount,
  onSync,
  onReset
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isDemoGuideOpen, setIsDemoGuideOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const currentPath = location.pathname;

  const handleRoleSwitch = () => {
    setRole("LANDING");
    navigate("/");
  };

  const handleResetConfirm = () => {
    onReset();
    setIsResetModalOpen(false);
    navigate("/");
  };

  // Connectivity Status helper
  const renderConnectivity = () => {
    if (isOffline) {
      if (pendingSyncCount > 0) {
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 rounded-full text-xs font-bold border border-slate-200">
            <Clock className="w-3.5 h-3.5 animate-pulse text-amber-500" />
            <span>{pendingSyncCount} {language === "ta" ? "காத்திருக்கின்றன" : "records queued"}</span>
          </div>
        );
      }
      return (
        <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-xs font-bold border border-slate-200">
          <CloudOff className="w-3.5 h-3.5 text-slate-400" />
          <span>{language === "ta" ? "இணையமில்லை — சேமிக்கப்பட்டுள்ளது" : "Offline — records saved safely"}</span>
        </div>
      );
    } else {
      if (pendingSyncCount > 0) {
        return (
          <button
            onClick={onSync}
            className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-full text-xs font-bold cursor-pointer transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-600" />
            <span>{language === "ta" ? "ஒத்திசைக்கவும்" : "Syncing"} {pendingSyncCount} {language === "ta" ? "பதிவுகள்" : "records"}</span>
          </button>
        );
      }
      return (
        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-xs font-bold">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
          <span>{language === "ta" ? "ஒத்திசைக்கப்பட்டது" : "All records synced"}</span>
        </div>
      );
    }
  };

  if (role === "LANDING") {
    return (
      <div className="min-h-screen bg-brand-bg flex flex-col justify-between">
        <header className="bg-white border-b border-slate-200 py-4 px-6 flex justify-between items-center shadow-xs">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white font-bold text-xl shadow-sm">
              PS
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 m-0 leading-none">Poshan Sahayak</h1>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-0.5">Speak. Confirm. Protect.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDemoGuideOpen(true)}
              className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 text-emerald-800 rounded-lg hover:bg-emerald-100 transition-colors text-xs font-bold cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Demo Guide</span>
            </button>
            <button
              onClick={() => setLanguage(language === "en" ? "ta" : "en")}
              className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>{language === "en" ? "தமிழ்" : "English"}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-8 flex flex-col justify-center">
          {children}
        </main>

        <footer className="bg-white border-t border-slate-200 py-5 px-4 text-center text-[10px] text-slate-500">
          <p>{getTranslation("disclaimerText", language)}</p>
          <p className="mt-1">© 2026 Poshan Sahayak. Built for Anganwadi Workers.</p>
        </footer>

        <DemoGuide isOpen={isDemoGuideOpen} onClose={() => setIsDemoGuideOpen(false)} lang={language} />
      </div>
    );
  }

  interface NavItem {
    path: string;
    label: string;
    icon: React.ComponentType<any>;
    isRecord?: boolean;
  }

  // Define navigation items based on role
  const workerNavItems: NavItem[] = [
    { path: "/worker", label: getTranslation("dashboard", language), icon: Home },
    { path: "/worker/children", label: getTranslation("children", language), icon: Users },
    { path: "/worker/record", label: getTranslation("recordMeasurement", language), icon: Mic, isRecord: true },
    { path: "/worker/more", label: language === "ta" ? "மேலும்" : "More", icon: MoreHorizontal }
  ];

  const supervisorNavItems: NavItem[] = [
    { path: "/supervisor", label: getTranslation("overview", language), icon: Home },
    { path: "/how-it-works", label: getTranslation("howItWorks", language), icon: BookOpen },
    { path: "/worker/more", label: language === "ta" ? "மேலும்" : "More", icon: MoreHorizontal }
  ];

  const navItems = role === "WORKER" ? workerNavItems : supervisorNavItems;

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col md:flex-row pb-20 md:pb-0">
      
      {/* 1. Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 shrink-0">
        <div className="p-6 border-b border-slate-800 flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white font-bold text-xl shadow-md">
              PS
            </div>
            <div>
              <h2 className="text-lg font-bold text-white m-0 leading-none">Poshan Sahayak</h2>
              <span className="text-[10px] text-emerald-500 font-bold tracking-wider uppercase">
                {role === "WORKER" ? "Anganwadi worker" : "Supervisor"}
              </span>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path || (item.path === "/worker" && currentPath === "/");
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm border ${
                  isActive
                    ? "bg-emerald-800 text-white border-emerald-700 shadow-md"
                    : "border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-2 bg-slate-950/20">
          <div className="flex flex-col gap-1.5 px-3 py-2 border border-slate-800 rounded-xl bg-slate-900/50 text-xs">
            <span className="text-slate-500 font-bold uppercase tracking-wider text-[9px]">Simulator Tools:</span>
            {/* Quick Toggle in Sidebar */}
            <div className="flex items-center justify-between mt-1">
              <span className="text-[10px] text-slate-400 font-medium">Connectivity</span>
              <button 
                onClick={() => setIsOffline(!isOffline)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${isOffline ? "bg-amber-600 text-white" : "bg-emerald-800 text-white"}`}
              >
                {isOffline ? "Go Online" : "Go Offline"}
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsResetModalOpen(true)}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl border border-dashed border-slate-800 text-xs font-semibold text-slate-500 hover:text-rose-400 hover:border-rose-950/50 hover:bg-rose-950/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>{getTranslation("resetData", language)}</span>
          </button>
          
          <button
            onClick={handleRoleSwitch}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{getTranslation("switchRole", language)}</span>
          </button>
        </div>
      </aside>

      {/* 2. Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Global Redesigned Header */}
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200 h-16 px-4 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-white font-bold text-sm">
              PS
            </div>
            <h1 className="text-base font-extrabold text-slate-900 m-0">Poshan Sahayak</h1>
          </div>

          {/* Persistent Connectivity Status and Controls */}
          <div className="flex items-center gap-3">
            {renderConnectivity()}
            
            {/* Quick Demo Guide Button */}
            <button
              onClick={() => setIsDemoGuideOpen(true)}
              className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-lg cursor-pointer flex items-center justify-center"
              title="Open Demo Guide"
            >
              <PlayCircle className="w-4.5 h-4.5" />
            </button>
          </div>
        </header>

        {/* 3. Main Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 max-w-3xl w-full mx-auto">
          {children}
        </main>

        {/* 4. Worker Mobile Bottom Navigation Bar (Home, Children, Record, More) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-45 bg-white border-t border-slate-200 text-slate-500 h-18 flex items-center justify-around px-2 shadow-lg">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path || (item.path === "/worker" && currentPath === "/");
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center gap-1.5 w-18 h-full transition-colors ${
                  isActive ? "text-brand-primary font-extrabold" : "text-slate-500 hover:text-slate-900 font-bold"
                }`}
              >
                <div className={`p-1 rounded-xl transition-all ${
                  item.isRecord && isActive 
                    ? "bg-brand-primary text-white scale-110 shadow-xs" 
                    : item.isRecord 
                      ? "bg-slate-100 text-slate-700" 
                      : ""
                }`}>
                  <Icon className={item.isRecord ? "w-5.5 h-5.5" : "w-5 h-5"} />
                </div>
                <span className="text-[10px] tracking-wide leading-none">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Global Guide & Modals */}
      <DemoGuide isOpen={isDemoGuideOpen} onClose={() => setIsDemoGuideOpen(false)} lang={language} />
      
      <ConfirmationModal
        isOpen={isResetModalOpen}
        title={getTranslation("resetConfirmTitle", language)}
        message={getTranslation("resetConfirmMsg", language)}
        confirmText={getTranslation("confirm", language)}
        cancelText={getTranslation("cancel", language)}
        onConfirm={handleResetConfirm}
        onCancel={() => setIsResetModalOpen(false)}
        isDangerous={true}
      />
    </div>
  );
};
