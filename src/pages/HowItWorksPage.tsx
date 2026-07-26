import React from "react";
import { 
  Mic, 
  Settings, 
  ShieldCheck, 
  Users, 
  Wifi,
  Globe,
  Camera,
  Cpu,
  Database,
  Lock
} from "lucide-react";
import { getTranslation, Language } from "../utils/translations";

interface HowItWorksPageProps {
  language: Language;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ language }) => {
  const steps = [
    {
      num: "01",
      title: "Worker Speaks Measurements",
      desc: "The Anganwadi worker starts recording and speaks the child's parameters (e.g. name, age, weight, and height) in natural language.",
      icon: Mic,
      bgColor: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400"
    },
    {
      num: "02",
      title: "Automated NLP Extraction",
      desc: "The system parses the text in real-time to isolate parameters like Weight (kg), Height (cm), Age (months) and pre-populates editable form fields.",
      icon: Settings,
      bgColor: "bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400"
    },
    {
      num: "03",
      title: "MUAC Ribbon Selection",
      desc: "The worker confirms the color zone shown on the physical MUAC measuring tape: Green (Normal), Yellow (MAM), or Red (SAM).",
      icon: ShieldCheck,
      bgColor: "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400"
    },
    {
      num: "04",
      title: "Nutrition Rules Engine",
      desc: "A local screening logic evaluates the weight, height, and MUAC input to categorize risk levels: Normal, MAM, SAM, or Needs Recheck.",
      icon: Cpu,
      bgColor: "bg-purple-50 text-purple-700 dark:bg-purple-950/20 dark:text-purple-400"
    },
    {
      num: "05",
      title: "Supervisor Dashboard Sync",
      desc: "Severe cases automatically trigger high-priority alerts on the supervisor's dashboard, initiating follow-up workflows.",
      icon: Users,
      bgColor: "bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400"
    },
    {
      num: "06",
      title: "Offline-First Sync",
      desc: "All screenings work offline in remote pockets. Data is buffered in local device storage and synchronized to the database once connection returns.",
      icon: Wifi,
      bgColor: "bg-teal-50 text-teal-700 dark:bg-teal-950/20 dark:text-teal-400"
    }
  ];

  const futures = [
    {
      title: "Bhashini API Speech Integration",
      desc: "Direct integration with India's Bhashini AI language models, enabling workers to speak in local dialects (Tamil, Hindi, Telugu, etc.) with automatic translation.",
      icon: Globe
    },
    {
      title: "Validated WHO Growth Engine",
      desc: "Incorporating complete WHO weight-for-height and weight-for-age reference standards to dynamically calculate precise standard deviations (Z-scores).",
      icon: Database
    },
    {
      title: "Computer Vision MUAC scanner",
      desc: "Using the smartphone camera to snap a photo of the child's arm with the MUAC ribbon, automatically detecting and validating the color zone using OCR.",
      icon: Camera
    },
    {
      title: "Government Portal Sync (Poshan Tracker)",
      desc: "Bidirectional APIs to directly sync diagnostic results and referral timelines with the national Poshan Tracker database.",
      icon: ShieldCheck
    },
    {
      title: "Secure Encrypted Database Sync",
      desc: "Cloud sync featuring end-to-end data encryption to protect personally identifiable health information of children and parents.",
      icon: Lock
    }
  ];

  return (
    <div className="space-y-12">
      {/* Introduction Banner */}
      <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-2xl shadow-2xs">
        <h2 className="text-3xl font-extrabold text-slate-900 leading-none">
          How Poshan Sahayak Works
        </h2>
        <p className="mt-3 text-slate-500 max-w-2xl leading-relaxed text-sm md:text-base">
          This system provides Anganwadi workers with a hands-free, voice-first nutrition screening tool. It expedites detection of Severe Acute Malnutrition (SAM) and Moderate Acute Malnutrition (MAM) cases, connecting rural communities directly to primary health care support.
        </p>
      </div>

      {/* Visual Workflow Steps */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-3 flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-emerald-700 rounded-full" />
          <span>Core MVP Screening Workflow</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div 
                key={step.num}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col justify-between hover:shadow-xs transition-all relative overflow-hidden"
              >
                <span className="absolute top-2 right-4 text-4xl font-extrabold text-slate-100 dark:text-slate-800 select-none">
                  {step.num}
                </span>
                
                <div>
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${step.bgColor}`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h4 className="font-bold text-slate-900 leading-snug">{step.title}</h4>
                  <p className="mt-2 text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-50 flex items-center">
                  <span className="text-[10px] bg-emerald-50 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 font-bold px-2 py-0.5 rounded uppercase">
                    Working MVP Feature
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Future Roadmap / Integrations */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-3 flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />
          <span>Planned Future Integrations</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {futures.map((fut, idx) => {
            const Icon = fut.icon;
            return (
              <div 
                key={idx}
                className="bg-indigo-50/20 border border-indigo-100/60 rounded-2xl p-5 flex items-start gap-4 hover:bg-indigo-50/40 transition-colors"
              >
                <div className="p-3 bg-indigo-100 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 rounded-xl shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-950 text-sm leading-snug">{fut.title}</h4>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">{fut.desc}</p>
                  <span className="mt-2 inline-block text-[9px] bg-indigo-100 text-indigo-800 font-bold px-1.5 py-0.5 rounded tracking-wide uppercase">
                    Future Phase
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
