import React from "react";
import { Play, X, Info } from "lucide-react";

interface DemoGuideProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "en" | "ta";
}

export const DemoGuide: React.FC<DemoGuideProps> = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;

  const steps = [
    { num: 1, text: "Click 'Continue as Anganwadi Worker' on the home page." },
    { num: 2, text: "Tap the floating 'Record Visit' microphone button at the bottom-right of the dashboard." },
    { num: 3, text: "Search or select 'Ravi Kumar' from the children listing." },
    { num: 4, text: "On the voice capture screen, tap 'Use Demo Voice'. The script will parse Ravi, age 36M, weight 11.0 kg, and height 82 cm." },
    { num: 5, text: "Adjust the weight or height parameters using the large steppers if desired." },
    { num: 6, text: "Tap the large 'Confirm & Continue' button at the bottom." },
    { num: 7, text: "In the MUAC screen, select the 'Yellow — Moderate Risk' tape option. Note the timestamp, then tap 'View Screening Result'." },
    { num: 8, text: "Review the risk summary hierarchy showing the 'Moderate Risk' overall status at the top, then tap 'Save Visit'." },
    { num: 9, text: "Navigate to the 'More' menu tab at the bottom and click 'Switch Role'." },
    { num: 10, text: "Click 'Continue as Supervisor' to load the triage dashboard." },
    { num: 11, text: "Locate 'Ravi Kumar' in the flagged children registry, sorted at the top of the queue." },
    { num: 12, text: "Adjust his follow-up action to 'Schedule Follow-up' or 'Refer to PHC' (triggers a clinic referral confirmation modal)." },
    { num: 13, text: "Switch back to 'Worker Portal' in the More settings, enable 'Offline' connectivity, and record another screening visit; note it shows as 'Queued'." },
    { num: 14, text: "Restore connectivity to 'Online' and click 'Sync Pending Records' to synchronize the record successfully." }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/40 backdrop-blur-xs animate-fade-in font-bold">
      <div className="w-full max-w-md h-full bg-white border-l border-slate-200 shadow-2xl flex flex-col p-6 overflow-y-auto animate-slide-in">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-2 text-brand-primary">
            <Play className="w-5 h-5 fill-current" />
            <h2 className="text-lg font-black">Hackathon Redesign Demo Guide</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-150 text-slate-400 hover:text-slate-600"
            aria-label="Close guide"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-xs flex gap-2.5 items-start mb-4 border border-emerald-100 font-semibold leading-relaxed">
          <Info className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Redesigned Field Guide</p>
            <p className="mt-1">
              Follow these steps to demonstrate how easily an Anganwadi worker can perform screening on a phone with one hand, and sync results offline.
            </p>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          {steps.map((step) => (
            <div key={step.num} className="flex gap-3 items-start">
              <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                {step.num}
              </span>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-150">
          <button
            onClick={onClose}
            className="w-full py-3 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl font-black shadow-md cursor-pointer text-center text-sm btn-active-state"
          >
            Start Redesign Demo
          </button>
        </div>
      </div>
    </div>
  );
};
