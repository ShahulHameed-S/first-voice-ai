import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Search, 
  Filter, 
  Plus, 
  Baby, 
  MapPin, 
  Calendar, 
  User, 
  X
} from "lucide-react";
import { Child, RiskCategory, FollowUpStatus } from "../types";
import { StatusBadge } from "../components/StatusBadge";
import { getTranslation, Language } from "../utils/translations";

interface ChildrenPageProps {
  childrenData: Child[];
  onAddChild: (child: Omit<Child, "measurements">) => void;
  language: Language;
}

export const ChildrenPage: React.FC<ChildrenPageProps> = ({
  childrenData,
  onAddChild,
  language
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState<string>("ALL");
  const [workerFilter, setWorkerFilter] = useState<string>("ALL");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New child form states
  const [newChildName, setNewChildName] = useState("");
  const [newChildAge, setNewChildAge] = useState<number>(36);
  const [newChildGender, setNewChildGender] = useState<"Male" | "Female" | "Other">("Male");
  const [newChildGuardian, setNewChildGuardian] = useState("");
  const [newChildVillage, setNewChildVillage] = useState("");
  const [newChildWorker, setNewChildWorker] = useState("Meena");
  const [formError, setFormError] = useState("");

  const filteredChildren = childrenData.filter((child) => {
    const matchesSearch = child.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          child.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          child.guardianName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRisk = riskFilter === "ALL" || child.currentStatus === riskFilter;
    const matchesWorker = workerFilter === "ALL" || child.assignedWorker === workerFilter;

    return matchesSearch && matchesRisk && matchesWorker;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!newChildName.trim()) {
      setFormError("Child name is required");
      return;
    }
    if (!newChildGuardian.trim()) {
      setFormError("Guardian name is required");
      return;
    }
    if (!newChildVillage.trim()) {
      setFormError("Village name is required");
      return;
    }
    if (newChildAge <= 0 || newChildAge > 60) {
      setFormError("Age must be between 1 and 60 months");
      return;
    }

    const newChildId = `CHILD-0${childrenData.length + 1}`;
    
    onAddChild({
      id: newChildId,
      name: newChildName.trim(),
      ageMonths: newChildAge,
      gender: newChildGender,
      guardianName: newChildGuardian.trim(),
      village: newChildVillage.trim(),
      assignedWorker: newChildWorker,
      currentStatus: "NORMAL",
      followUpStatus: "NOT_REQUIRED"
    });

    // Reset Form & Close Modal
    setNewChildName("");
    setNewChildAge(36);
    setNewChildGender("Male");
    setNewChildGuardian("");
    setNewChildVillage("");
    setNewChildWorker("Meena");
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      {/* Header */}
      <div className="flex flex-col gap-3 justify-between items-start">
        <div>
          <h2 className="text-xl font-black text-slate-900 leading-none">
            {getTranslation("allChildren", language)}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {language === "ta" ? "அனைத்து பதிவு செய்யப்பட்ட குழந்தைகளின் விவரங்களையும் காண்க." : "Search and manage all children registered in the system."}
          </p>
        </div>
        
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="w-full py-4 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl font-black text-sm shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 btn-active-state"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>{language === "ta" ? "புதிய குழந்தை பதிவு" : "Register New Child"}</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-2xs space-y-3 font-bold">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder={getTranslation("searchChild", language)}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-primary placeholder-slate-400"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 text-[10px]">
          {/* Risk Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1">
            <Filter className="w-3 h-3 text-slate-400 shrink-0" />
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full font-bold text-slate-700 bg-transparent py-1.5 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Statuses</option>
              <option value="NORMAL">Normal</option>
              <option value="MAM">MAM</option>
              <option value="SAM">SAM</option>
              <option value="NEEDS_RECHECK">Needs Recheck</option>
            </select>
          </div>

          {/* Worker Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1">
            <User className="w-3 h-3 text-slate-400 shrink-0" />
            <select
              value={workerFilter}
              onChange={(e) => setWorkerFilter(e.target.value)}
              className="w-full font-bold text-slate-700 bg-transparent py-1.5 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Workers</option>
              <option value="Meena">Meena</option>
              <option value="Lakshmi">Lakshmi</option>
              <option value="Selvi">Selvi</option>
            </select>
          </div>
        </div>
      </div>

      {/* Children list */}
      <div className="space-y-3">
        {filteredChildren.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl py-12 text-center text-slate-400">
            <Baby className="w-10 h-10 mx-auto opacity-35 mb-2" />
            <p className="text-xs font-bold">No children found matching criteria</p>
          </div>
        ) : (
          filteredChildren.map((child) => {
            const latest = child.measurements && child.measurements.length > 0
              ? child.measurements[child.measurements.length - 1]
              : null;
            
            const ageYears = Math.floor(child.ageMonths / 12);
            const ageRemainMonths = child.ageMonths % 12;
            const ageText = ageYears > 0 
              ? `${ageYears} ${language === "ta" ? "ஆண்டு" : "year"}${ageYears > 1 ? "s" : ""} ${ageRemainMonths > 0 ? `${ageRemainMonths} m` : ""}`
              : `${child.ageMonths} months`;

            return (
              <div 
                key={child.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-350 transition-all font-bold shadow-2xs"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-bg text-brand-primary border border-slate-200 font-black flex items-center justify-center text-sm shrink-0">
                        {child.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-slate-900 leading-tight truncate max-w-[130px]">
                          {child.name}
                        </h3>
                        <span className="text-[9px] bg-slate-100 font-bold px-1.5 py-0.5 rounded text-slate-500 mt-1 inline-block">
                          {child.id}
                        </span>
                      </div>
                    </div>
                    <StatusBadge status={child.currentStatus} lang={language} size="sm" />
                  </div>

                  <div className="mt-3.5 space-y-1 text-[11px] text-slate-600 font-semibold border-t border-slate-50 pt-2.5">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Age:</span>
                      <span className="text-slate-800">{ageText}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Guardian:</span>
                      <span className="text-slate-800 truncate max-w-[120px]">{child.guardianName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Village:</span>
                      <span className="text-slate-800">{child.village}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Worker:</span>
                      <span className="text-slate-800">{child.assignedWorker}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3 text-[10px] font-bold">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Last visit: {latest ? latest.date : "Never"}</span>
                  </span>
                  
                  <Link
                    to={`/children/${child.id}`}
                    className="px-3.5 py-2 border border-slate-250 hover:bg-slate-50 text-slate-700 rounded-xl transition-all cursor-pointer btn-active-state shadow-2xs"
                  >
                    {getTranslation("openRecord", language)}
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Child Modal Dialog */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-5 relative border border-slate-200 font-bold">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2 mb-4 text-brand-primary">
              <Baby className="w-5.5 h-5.5" />
              <h3 className="text-lg font-black text-slate-900">Register New Child</h3>
            </div>

            {formError && (
              <p className="p-2.5 bg-rose-50 border border-rose-200 text-rose-800 text-[11px] rounded-xl font-semibold mb-3">
                {formError}
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newChildName}
                  onChange={(e) => setNewChildName(e.target.value)}
                  placeholder="e.g. Rahul Kumar"
                  className="w-full px-3.5 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Age (Months) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    required
                    value={newChildAge}
                    onChange={(e) => setNewChildAge(parseInt(e.target.value) || 36)}
                    className="w-full px-3.5 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Gender *
                  </label>
                  <select
                    value={newChildGender}
                    onChange={(e) => setNewChildGender(e.target.value as any)}
                    className="w-full px-3.5 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50 focus:outline-none cursor-pointer"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Parent / Guardian Name *
                </label>
                <input
                  type="text"
                  required
                  value={newChildGuardian}
                  onChange={(e) => setNewChildGuardian(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Village Name *
                </label>
                <input
                  type="text"
                  required
                  value={newChildVillage}
                  onChange={(e) => setNewChildVillage(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50 focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Assigned Worker *
                </label>
                <select
                  value={newChildWorker}
                  onChange={(e) => setNewChildWorker(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-205 rounded-xl text-xs bg-slate-50 focus:outline-none cursor-pointer"
                >
                  <option value="Meena">Meena</option>
                  <option value="Lakshmi">Lakshmi</option>
                  <option value="Selvi">Selvi</option>
                </select>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer btn-active-state"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4.5 py-2 text-xs text-white bg-brand-primary hover:bg-brand-primary-hover rounded-xl shadow-xs cursor-pointer btn-active-state"
                >
                  Save Child
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
