import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  User, 
  MapPin, 
  Calendar, 
  AlertTriangle, 
  AlertCircle, 
  CheckCircle,
  RefreshCw,
  Clock,
  Weight,
  Ruler,
  Activity,
  Heart,
  ChevronRight
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from "recharts";
import { Child, RiskCategory, FollowUpStatus } from "../types";
import { StatusBadge } from "../components/StatusBadge";
import { getTranslation, Language } from "../utils/translations";
import { ConfirmationModal } from "../components/ConfirmationModal";

interface ChildDetailsPageProps {
  childrenData: Child[];
  onUpdateFollowUp: (childId: string, status: FollowUpStatus) => void;
  language: Language;
}

export const ChildDetailsPage: React.FC<ChildDetailsPageProps> = ({
  childrenData,
  onUpdateFollowUp,
  language
}) => {
  const { childId } = useParams<{ childId: string }>();
  const navigate = useNavigate();
  const [isConfirmFollowUpOpen, setIsConfirmFollowUpOpen] = useState(false);

  const child = childrenData.find((c) => c.id === childId);

  if (!child) {
    return (
      <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl shadow-2xs">
        <AlertCircle className="w-12 h-12 text-rose-600 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-slate-800">Child record not found</h3>
        <button
          onClick={() => navigate(-1)}
          className="mt-6 px-5 py-2.5 bg-brand-primary text-white font-bold rounded-xl shadow-xs hover:bg-brand-primary-hover transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  const chronMeasurements = [...child.measurements].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  const descMeasurements = [...child.measurements].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const latest = descMeasurements[0];

  // Map Recharts data
  const chartData = chronMeasurements.slice(-6).map((m) => ({
    date: new Date(m.date).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    Weight: m.weightKg
  }));

  const handleMarkFollowUpCompleted = () => {
    onUpdateFollowUp(child.id, "REVIEWED");
    setIsConfirmFollowUpOpen(false);
  };

  // Get primary recommended action
  const getPrimaryAction = (result: RiskCategory): string => {
    switch (result) {
      case "NORMAL":
        return language === "ta" ? "வழக்கமான கண்காணிப்பைத் தொடரவும்" : "Continue routine monitoring";
      case "MAM":
        return language === "ta" ? "7 நாட்களுக்குள் தொடர் வருகையைத் திட்டமிடுங்கள்" : "Schedule follow-up within 7 days";
      case "SAM":
        return language === "ta" ? "அருகிலுள்ள PHC-க்கு குழந்தையைப் பரிந்துரைக்கவும்" : "Refer for urgent clinical assessment at PHC";
      case "NEEDS_RECHECK":
        return language === "ta" ? "அளவீடுகளை மீண்டும் செய்யவும் (முரண்பாடு)" : "Repeat and check all measurements";
      default:
        return language === "ta" ? "அளவீடுகளைச் சரிபார்க்கவும்" : "Verify entered measurements";
    }
  };

  // Combined result header styles
  const getCombinedResultHeader = (status: RiskCategory) => {
    switch (status) {
      case "NORMAL":
        return {
          bgColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
          label: language === "ta" ? "இயல்பு உறுதி செய்யப்பட்டது" : "Confirmed Normal",
          desc: language === "ta" ? "இரு பரிசோதனை சமிக்ஞைகளும் சாதாரணமாக உள்ளன." : "Both screening signals are normal."
        };
      case "MAM":
        return {
          bgColor: "bg-yellow-50 text-yellow-900 border-yellow-250",
          label: language === "ta" ? "மிதமான அபாயம்" : "Moderate Risk",
          desc: language === "ta" ? "சமிக்ஞைகள் மிதமான ஊட்டச்சத்து அபாயத்தை உறுதி செய்கின்றன." : "Signals confirm moderate nutrition risk."
        };
      case "SAM":
        return {
          bgColor: "bg-red-50 text-red-950 border-red-200",
          label: language === "ta" ? "கடுமையான அபாயம் உறுதி செய்யப்பட்டது" : "Confirmed Severe Risk",
          desc: language === "ta" ? "இரு சமிக்ஞைகளும் அவசர மருத்துவக் கண்காணிப்பைக் குறிக்கின்றன." : "Both signals indicate urgent clinical follow-up."
        };
      case "NEEDS_RECHECK":
        return {
          bgColor: "bg-orange-50 text-orange-950 border-orange-350",
          label: language === "ta" ? "மீண்டும் சரிபார்க்கவும்" : "Needs Recheck",
          desc: language === "ta" ? "இரு பரிசோதனை சமிக்ஞைகளும் முரண்படுகின்றன. அளவீடுகளை மீண்டும் செய்யவும்." : "The two screening signals do not agree. Please repeat the measurements."
        };
      default:
        return {
          bgColor: "bg-slate-50 text-slate-800 border-slate-200",
          label: language === "ta" ? "அளவீட்டுப் பிழை" : "Measurement Error",
          desc: language === "ta" ? "பிழையைத் திருத்தி மீண்டும் சேமிக்கவும்." : "Correct the entry errors."
        };
    }
  };

  const statusHeader = getCombinedResultHeader(child.currentStatus);

  const ageYears = Math.floor(child.ageMonths / 12);
  const ageRemainMonths = child.ageMonths % 12;
  const ageText = ageYears > 0 
    ? `${ageYears} ${language === "ta" ? "ஆண்டு" : "year"}${ageYears > 1 ? "s" : ""} ${ageRemainMonths > 0 ? `${ageRemainMonths} m` : ""}`
    : `${child.ageMonths} months`;

  return (
    <div className="space-y-5 pb-16 max-w-md mx-auto">
      {/* Back navigation */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-650 cursor-pointer transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-lg font-black text-slate-900 leading-tight">Child Profile Screen</h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ID: {child.id}</p>
        </div>
      </div>

      {/* Profile Overview (Visually compact) */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-brand-bg text-brand-primary border border-slate-200 font-black flex items-center justify-center text-lg select-none shrink-0">
            {child.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 leading-snug">{child.name}</h3>
            <p className="text-xs text-slate-500 font-semibold mt-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {child.village}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-3.5 grid grid-cols-2 gap-3 text-xs font-semibold text-slate-600">
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Age</span>
            <span className="text-slate-800 font-black text-sm">{ageText}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Gender</span>
            <span className="text-slate-800 font-black text-sm">{child.gender}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Guardian</span>
            <span className="text-slate-800 font-black text-sm truncate max-w-[130px] block">{child.guardianName}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Worker</span>
            <span className="text-slate-800 font-black text-sm">{child.assignedWorker}</span>
          </div>
        </div>
      </div>

      {/* Prominent Combined Status Banner */}
      <div className={`border-2 rounded-2xl p-5 shadow-2xs text-center space-y-2 ${statusHeader.bgColor}`}>
        <span className="text-[10px] uppercase font-extrabold tracking-widest block opacity-75">Combined Assessment</span>
        <h3 className="text-xl font-black">{statusHeader.label}</h3>
        <p className="text-xs font-bold leading-normal">{statusHeader.desc}</p>
      </div>

      {/* Signal Comparisons (Side-by-side / Stacks on narrow mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Growth Measurement Signal */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xs space-y-2">
          <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wide block">Growth Measurement</span>
          <p className="text-xs font-bold text-slate-700 leading-snug">
            Primary Result: <span className="font-extrabold text-slate-900">{latest ? latest.primaryResult : "N/A"}</span>
          </p>
          <div className="flex gap-4 text-xs font-black text-slate-900 border-t border-slate-100 pt-2 mt-1">
            <span className="flex items-center gap-1 font-semibold"><Weight className="w-3.5 h-3.5 text-brand-primary" /> {latest ? latest.weightKg : "--"} kg</span>
            <span className="flex items-center gap-1 font-semibold"><Ruler className="w-3.5 h-3.5 text-brand-primary" /> {latest ? latest.heightCm : "--"} cm</span>
          </div>
        </div>

        {/* MUAC Signal */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xs space-y-2">
          <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wide block">MUAC Tape Ribbon</span>
          <p className="text-xs font-bold text-slate-700 leading-snug">
            Tape Color: <span className="font-extrabold text-slate-900">{latest ? latest.muacZone : "N/A"}</span>
          </p>
          <div className="flex items-center gap-1.5 text-xs font-black text-slate-900 border-t border-slate-100 pt-2 mt-1">
            <span className={`w-3.5 h-3.5 rounded-full ${
              latest?.muacZone === "RED" ? "bg-red-500" : latest?.muacZone === "YELLOW" ? "bg-amber-400" : "bg-emerald-500"
            }`} />
            <span className="font-semibold">{latest ? latest.muacZone : "--"} Indicating</span>
          </div>
        </div>
      </div>

      {/* Primary Recommended Action Card */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-3.5">
        <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">Recommended Action Plan</span>
        
        <div className="p-4 bg-brand-bg border border-brand-primary/20 text-brand-primary rounded-xl text-center">
          <h4 className="text-sm font-black text-slate-900 uppercase">Primary Next Action</h4>
          <p className="text-base font-black text-slate-900 mt-1 leading-snug">
            {getPrimaryAction(child.currentStatus)}
          </p>
        </div>

        {latest && (
          <ul className="space-y-2 text-xs font-bold text-slate-700 leading-normal pl-1 border-t border-slate-100 pt-3">
            {latest.recommendedActions.map((action, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-brand-primary rounded-full mt-1.5 shrink-0" />
                <span>{action}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Steppers & inputs are read-only. Let's make sure history list and mini chart exist */}

      {/* Weight History mini chart */}
      {chartData.length >= 3 ? (
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-4">
          <div>
            <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">Growth progress</span>
            <h4 className="text-xs font-black text-slate-900 mt-0.5">Weight Progress Curve (kg)</h4>
          </div>
          
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={9} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "8px", border: "none", color: "#fff", fontSize: "10px" }} />
                <Line 
                  type="monotone" 
                  dataKey="Weight" 
                  stroke="#0D5C53" 
                  strokeWidth={2.5} 
                  dot={{ r: 3, stroke: "#0D5C53", strokeWidth: 1.5, fill: "#fff" }} 
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-500 italic text-center font-bold">
            Weight shows stable progress over the last {chartData.length} screenings.
          </p>
        </div>
      ) : (
        /* Visit History list fallback if limited data */
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-3">
          <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">History Logs</span>
          <div className="space-y-2">
            {descMeasurements.map((m, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs font-semibold p-2.5 bg-slate-50 rounded-xl border border-slate-150">
                <span className="font-bold text-slate-900">{m.date}</span>
                <span className="text-slate-500">W: {m.weightKg}kg | H: {m.heightCm}cm</span>
                <StatusBadge status={m.combinedResult} lang={language} size="sm" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Follow-up Action Block */}
      {child.followUpStatus !== "REVIEWED" && (
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-3">
          <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">Action Completion</span>
          <button
            onClick={() => setIsConfirmFollowUpOpen(true)}
            className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm rounded-xl cursor-pointer shadow-xs btn-active-state text-center"
          >
            Mark Follow-up Completed
          </button>
        </div>
      )}

      {/* Comprehensive Log of all screenings */}
      {chartData.length >= 3 && (
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-3">
          <h4 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-2">Screening History Logs</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {descMeasurements.map((m, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-150 space-y-1.5 text-xs font-semibold">
                <div className="flex justify-between items-center">
                  <span className="text-slate-900 font-bold">{m.date}</span>
                  <StatusBadge status={m.combinedResult} lang={language} size="sm" />
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-1">
                  <span>W: {m.weightKg}kg | H: {m.heightCm}cm</span>
                  <span>MUAC: {m.muacZone}</span>
                  <span className="uppercase text-[9px] font-bold text-slate-400">{m.syncStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ConfirmationModal
        isOpen={isConfirmFollowUpOpen}
        title="Confirm Follow-Up Completion"
        message="Are you sure you want to mark this follow-up as completed? This will update the child's tracking status and alert supervisors."
        confirmText="Confirm Completed"
        cancelText="Cancel"
        onConfirm={handleMarkFollowUpCompleted}
        onCancel={() => setIsConfirmFollowUpOpen(false)}
        isDangerous={false}
      />
    </div>
  );
};
