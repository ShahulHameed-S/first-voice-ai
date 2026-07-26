import React, { useEffect } from "react";
import { CheckCircle, XCircle, Info, X } from "lucide-react";

interface ToastProps {
  message: string;
  type: "success" | "error" | "info";
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose, duration = 4000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  let bgColor = "bg-slate-900 text-white";
  let Icon = Info;

  if (type === "success") {
    bgColor = "bg-emerald-600 text-white";
    Icon = CheckCircle;
  } else if (type === "error") {
    bgColor = "bg-rose-600 text-white";
    Icon = XCircle;
  }

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:w-96 z-50 flex items-center justify-between p-4 rounded-xl shadow-xl animate-bounce-short transition-all border border-black/10 text-sm font-medium gap-3 bg-opacity-95 backdrop-blur-sm bg-slate-900 text-slate-100">
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5 shrink-0" />
        <p className="leading-normal">{message}</p>
      </div>
      <button 
        onClick={onClose} 
        className="p-1 rounded-full hover:bg-white/10 text-white/75 hover:text-white transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
