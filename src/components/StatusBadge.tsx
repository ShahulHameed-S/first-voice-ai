import React from "react";
import { 
  CheckCircle, 
  AlertTriangle, 
  AlertCircle, 
  RefreshCw, 
  Clock, 
  CloudCheck, // Wait, let's see what icons exist in lucide-react. Standard are: CloudUpload, CloudLightning, CloudCheck or check for simple icons like Cloud, CloudOff, Database, Check
  Cloud,
  Check
} from "lucide-react";
import { RiskCategory, FollowUpStatus, SyncStatus } from "../types";
import { getTranslation, Language } from "../utils/translations";

interface StatusBadgeProps {
  status: RiskCategory | FollowUpStatus | SyncStatus;
  lang: Language;
  size?: "sm" | "md" | "lg";
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, lang, size = "md" }) => {
  let bgColor = "bg-slate-100 text-slate-700 border-slate-200";
  let textColor = "text-slate-800";
  let borderStyle = "border";
  let Icon: React.ComponentType<any> = CheckCircle;
  let text = String(status);

  switch (status) {
    // 1. Normal Screening State
    case "NORMAL":
      bgColor = "bg-emerald-100 text-emerald-900 border-emerald-300";
      Icon = CheckCircle;
      text = getTranslation("NORMAL", lang);
      break;

    // 2. MAM / Moderate Risk State (Golden Yellow)
    case "MAM":
      bgColor = "bg-yellow-100 text-yellow-900 border-yellow-300";
      Icon = AlertTriangle;
      text = getTranslation("MAM", lang);
      break;

    // 3. Needs Recheck State (Orange/Amber - clearly distinct from MAM/SAM)
    case "NEEDS_RECHECK":
      bgColor = "bg-orange-100 text-orange-950 border-orange-350";
      Icon = RefreshCw;
      text = getTranslation("NEEDS_RECHECK", lang);
      break;

    // 4. SAM / Severe Risk State (Red)
    case "SAM":
      bgColor = "bg-red-100 text-red-950 border-red-300";
      Icon = AlertCircle;
      text = getTranslation("SAM", lang);
      break;

    // 5. Measurement Error Fallback State
    case "MEASUREMENT_ERROR":
      bgColor = "bg-stone-100 text-stone-900 border-stone-300";
      Icon = AlertCircle;
      text = getTranslation("MEASUREMENT_ERROR", lang);
      break;

    // 6. Sync States (Queued / Pending Sync)
    case "PENDING_SYNC":
      bgColor = "bg-slate-100 text-slate-600 border-slate-200";
      Icon = Clock;
      text = lang === "ta" ? "காத்திருக்கிறது" : "Queued";
      break;
    case "SYNCED":
      bgColor = "bg-emerald-50 text-emerald-800 border-emerald-200";
      Icon = Check;
      text = lang === "ta" ? "ஒத்திசைக்கப்பட்டது" : "Synced";
      break;

    // 7. Supervisor Follow-up Statuses
    case "NOT_REQUIRED":
      bgColor = "bg-slate-100 text-slate-600 border-slate-200";
      Icon = CheckCircle;
      text = lang === "ta" ? "தேவையில்லை" : "Not Required";
      break;
    case "PENDING":
      bgColor = "bg-yellow-50 text-yellow-800 border-yellow-250";
      Icon = AlertTriangle;
      text = lang === "ta" ? "நிலுவையில் உள்ளது" : "Pending";
      break;
    case "SCHEDULED":
      bgColor = "bg-orange-50 text-orange-800 border-orange-250";
      Icon = RefreshCw;
      text = lang === "ta" ? "திட்டமிடப்பட்டது" : "Scheduled";
      break;
    case "REFERRED_TO_PHC":
      bgColor = "bg-red-50 text-red-800 border-red-200";
      Icon = AlertCircle;
      text = lang === "ta" ? "PHC-க்கு பரிந்துரை" : "Referred to PHC";
      break;
    case "REVIEWED":
      bgColor = "bg-emerald-50 text-emerald-700 border-emerald-200";
      Icon = CheckCircle;
      text = lang === "ta" ? "மதிப்பிடப்பட்டது" : "Reviewed";
      break;
  }

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs gap-1 border",
    md: "px-2.5 py-1 text-sm gap-1.5 border",
    lg: "px-4 py-2 text-base gap-2 border"
  };

  return (
    <span className={`inline-flex items-center font-bold rounded-lg ${bgColor} ${borderStyle} ${sizeClasses[size]}`}>
      <Icon className={size === "sm" ? "w-3.5 h-3.5" : size === "md" ? "w-4 h-4" : "w-5 h-5"} />
      <span>{text}</span>
    </span>
  );
};
