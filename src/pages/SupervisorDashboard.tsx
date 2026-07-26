import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  AlertCircle, 
  RefreshCw, 
  User, 
  MapPin, 
  Calendar, 
  FileText,
  Activity,
  Filter,
  CheckCircle,
  AlertTriangle,
  X
} from "lucide-react";
import { Child, RiskCategory, FollowUpStatus } from "../types";
import { StatusBadge } from "../components/StatusBadge";
import { getTranslation, Language } from "../utils/translations";
import { ConfirmationModal } from "../components/ConfirmationModal";

interface SupervisorDashboardProps {
  childrenData: Child[];
  onUpdateFollowUp: (childId: string, status: FollowUpStatus) => void;
  language: Language;
}

export const SupervisorDashboard: React.FC<SupervisorDashboardProps> = ({
  childrenData,
  onUpdateFollowUp,
  language
}) => {
  // Filters
  const [workerFilter, setWorkerFilter] = useState("ALL");
  const [riskFilter, setRiskFilter] = useState("ALL");
  const [followUpFilter, setFollowUpFilter] = useState("ALL");

  // PHC Referral Modal state
  const [referralChildId, setReferralChildId] = useState<string | null>(null);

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

  // Sorting: SAM -> Recheck -> MAM -> Normal, then oldest visit first
  const sortedFlaggedChildren = [...childrenData].sort((a, b) => {
    const pA = getRiskPriority(a.currentStatus);
    const pB = getRiskPriority(b.currentStatus);

    if (pA !== pB) {
      return pA - pB;
    }

    return getChildLatestDate(a) - getChildLatestDate(b);
  });

  // Apply filters
  const filteredChildren = sortedFlaggedChildren.filter((child) => {
    const matchesWorker = workerFilter === "ALL" || child.assignedWorker === workerFilter;
    const matchesRisk = riskFilter === "ALL" || child.currentStatus === riskFilter;
    const matchesFollowUp = followUpFilter === "ALL" || child.followUpStatus === followUpFilter;
    
    // Only display children that have some alerts if riskFilter is default ALL,
    // or let it filter normally. Let's make sure supervisors see everything matching filter criteria.
    return matchesWorker && matchesRisk && matchesFollowUp;
  });

  // Analytics (Flagged/Triage Metrics)
  const severeCount = childrenData.filter((c) => c.currentStatus === "SAM").length;
  const recheckCount = childrenData.filter((c) => c.currentStatus === "NEEDS_RECHECK").length;
  const moderateCount = childrenData.filter((c) => c.currentStatus === "MAM").length;
  const pendingFollowUp = childrenData.filter((c) => c.followUpStatus === "PENDING" || c.followUpStatus === "SCHEDULED").length;

  const handleStatusChange = (childId: string, newStatus: FollowUpStatus) => {
    if (newStatus === "REFERRED_TO_PHC") {
      setReferralChildId(childId);
    } else {
      onUpdateFollowUp(childId, newStatus);
    }
  };

  const handleConfirmPHC = () => {
    if (referralChildId) {
      onUpdateFollowUp(referralChildId, "REFERRED_TO_PHC");
      setReferralChildId(null);
    }
  };

  const handleClearFilters = () => {
    setWorkerFilter("ALL");
    setRiskFilter("ALL");
    setFollowUpFilter("ALL");
  };

  const isFiltered = workerFilter !== "ALL" || riskFilter !== "ALL" || followUpFilter !== "ALL";

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-10">
      
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-slate-900 leading-tight">
          Supervisor Triage Center
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Priority log of child nutritional status reports and clinic referrals.
        </p>
      </div>

      {/* Flagged-focus summary counts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Severe */}
        <div className="bg-red-50/50 border border-red-200 p-4 rounded-xl shadow-2xs text-center">
          <span className="text-[10px] font-bold text-red-700 uppercase tracking-wider block">Severe Risk</span>
          <p className="text-2xl font-black text-red-950 mt-1">{severeCount}</p>
        </div>

        {/* Recheck */}
        <div className="bg-orange-50/50 border border-orange-200 p-4 rounded-xl shadow-2xs text-center">
          <span className="text-[10px] font-bold text-orange-700 uppercase tracking-wider block">Recheck Required</span>
          <p className="text-2xl font-black text-orange-950 mt-1">{recheckCount}</p>
        </div>

        {/* Moderate */}
        <div className="bg-yellow-50/50 border border-yellow-250 p-4 rounded-xl shadow-2xs text-center">
          <span className="text-[10px] font-bold text-yellow-800 uppercase tracking-wider block">Moderate Risk</span>
          <p className="text-2xl font-black text-yellow-950 mt-1">{moderateCount}</p>
        </div>

        {/* Pending Follow-up */}
        <div className="bg-blue-50/50 border border-blue-200 p-4 rounded-xl shadow-2xs text-center">
          <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block">Pending Visits</span>
          <p className="text-2xl font-black text-blue-955 mt-1">{pendingFollowUp}</p>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xs space-y-3 font-bold">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" />
            <span>Triage Filters</span>
          </h3>
          {isFiltered && (
            <button
              onClick={handleClearFilters}
              className="text-xs text-rose-600 hover:text-rose-700 flex items-center gap-0.5 cursor-pointer font-bold"
            >
              <X className="w-3 h-3" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Worker */}
          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Assigned Worker</label>
            <select
              value={workerFilter}
              onChange={(e) => setWorkerFilter(e.target.value)}
              className="w-full text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 cursor-pointer"
            >
              <option value="ALL">All Workers</option>
              <option value="Meena">Meena</option>
              <option value="Lakshmi">Lakshmi</option>
              <option value="Selvi">Selvi</option>
            </select>
          </div>

          {/* Risk Level */}
          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Nutrition Alert</label>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="w-full text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 cursor-pointer"
            >
              <option value="ALL">All Risk Levels</option>
              <option value="SAM">Severe Risk</option>
              <option value="NEEDS_RECHECK">Needs Recheck</option>
              <option value="MAM">Moderate Risk</option>
              <option value="NORMAL">Normal</option>
            </select>
          </div>

          {/* Follow-up status */}
          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Follow-up status</label>
            <select
              value={followUpFilter}
              onChange={(e) => setFollowUpFilter(e.target.value)}
              className="w-full text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 cursor-pointer"
            >
              <option value="ALL">All Follow-ups</option>
              <option value="PENDING">Pending</option>
              <option value="SCHEDULED">Scheduled</option>
              <option value="REFERRED_TO_PHC">Referred to PHC</option>
              <option value="REVIEWED">Reviewed</option>
              <option value="NOT_REQUIRED">Not Required</option>
            </select>
          </div>
        </div>
      </div>

      {/* Flagged registrations list */}
      <div className="space-y-4">
        <h3 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-2">
          Flagged Children Registry ({filteredChildren.length})
        </h3>

        {filteredChildren.length === 0 ? (
          <div className="bg-white py-12 border border-slate-200 rounded-2xl text-center text-slate-400 font-semibold">
            No children match the active triage filters.
          </div>
        ) : (
          <>
            {/* 1. Mobile Layout: Stacked Triage Cards (Visible on mobile screens) */}
            <div className="block sm:hidden space-y-3">
              {filteredChildren.map((child) => {
                const latest = child.measurements[child.measurements.length - 1];
                return (
                  <div 
                    key={child.id}
                    className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-350 transition-all space-y-4"
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-extrabold text-base text-slate-900 leading-snug">{child.name}</h4>
                          <span className="text-[9px] bg-slate-100 font-bold px-1.5 py-0.5 rounded text-slate-500 mt-1 inline-block">{child.id}</span>
                        </div>
                        <StatusBadge status={child.currentStatus} lang={language} size="sm" />
                      </div>

                      {/* Read-Only Screening Parameters */}
                      <div className="mt-3.5 space-y-1.5 text-xs text-slate-600 border-t border-slate-50 pt-2 font-semibold">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Village:</span>
                          <span className="text-slate-800">{child.village}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Worker:</span>
                          <span className="text-slate-800">{child.assignedWorker}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Last visit:</span>
                          <span className="text-slate-800">{latest ? latest.date : "Never"}</span>
                        </div>
                        <div className="flex justify-between items-center border-t border-slate-50 pt-1.5 mt-1.5">
                          <span className="text-slate-450 text-[10px] uppercase font-bold tracking-wider">Follow-up status:</span>
                          <StatusBadge status={child.followUpStatus} lang={language} size="sm" />
                        </div>
                      </div>
                    </div>

                    {/* Workflow actions dropdown */}
                    <div className="flex justify-between items-center gap-3 pt-3 border-t border-slate-100">
                      <select
                        value={child.followUpStatus}
                        onChange={(e) => handleStatusChange(child.id, e.target.value as FollowUpStatus)}
                        className="text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 cursor-pointer focus:outline-none"
                      >
                        <option value="NOT_REQUIRED">Not Required</option>
                        <option value="PENDING">Pending Action</option>
                        <option value="SCHEDULED">Schedule Follow-up</option>
                        <option value="REFERRED_TO_PHC">Refer to PHC</option>
                        <option value="REVIEWED">Mark Reviewed</option>
                      </select>

                      <Link
                        to={`/children/${child.id}`}
                        className="px-3.5 py-2 border border-slate-250 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer btn-active-state shadow-2xs"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Profile</span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 2. Tablet & Desktop Layout: Clean Spreadsheet Table */}
            <div className="hidden sm:block bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs divide-y divide-slate-150 font-bold text-slate-750">
                  <thead className="bg-slate-50 text-[10px] text-slate-450 font-extrabold uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3">Child Info</th>
                      <th className="px-4 py-3">Village</th>
                      <th className="px-4 py-3">Worker</th>
                      <th className="px-4 py-3">Last Visit</th>
                      <th className="px-4 py-3">Nutrition Alert</th>
                      <th className="px-4 py-3">Follow-up status</th>
                      <th className="px-4 py-3">Triage actions</th>
                      <th className="px-4 py-3 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredChildren.map((child) => {
                      const latest = child.measurements[child.measurements.length - 1];
                      return (
                        <tr key={child.id} className="hover:bg-slate-55/40">
                          <td className="px-4 py-3.5">
                            <div>
                              <p className="font-extrabold text-sm text-slate-900 leading-tight">{child.name}</p>
                              <span className="text-[10px] text-slate-400 font-semibold">{child.id}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-slate-600 font-semibold">{child.village}</td>
                          <td className="px-4 py-3.5 text-slate-650 font-semibold">{child.assignedWorker}</td>
                          <td className="px-4 py-3.5 text-slate-550 font-semibold">{latest ? latest.date : "Never"}</td>
                          <td className="px-4 py-3.5">
                            <StatusBadge status={child.currentStatus} lang={language} size="sm" />
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge status={child.followUpStatus} lang={language} size="sm" />
                          </td>
                          <td className="px-4 py-3.5">
                            <select
                              value={child.followUpStatus}
                              onChange={(e) => handleStatusChange(child.id, e.target.value as FollowUpStatus)}
                              className="text-[11px] font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none cursor-pointer"
                            >
                              <option value="NOT_REQUIRED">Not Required</option>
                              <option value="PENDING">Pending Action</option>
                              <option value="SCHEDULED">Schedule Follow-up</option>
                              <option value="REFERRED_TO_PHC">Refer to PHC</option>
                              <option value="REVIEWED">Mark Reviewed</option>
                            </select>
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <Link
                              to={`/children/${child.id}`}
                              className="inline-flex items-center justify-center p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all cursor-pointer"
                              title="View full child file"
                            >
                              <FileText className="w-4 h-4" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>

      {/* PHC confirmation modal */}
      <ConfirmationModal
        isOpen={referralChildId !== null}
        title="Confirm Clinic Referral to PHC"
        message="Are you sure you want to refer this child to the Primary Health Centre (PHC)? This will flag the case as referred for clinical diagnostics, notifying doctors immediately."
        confirmText="Confirm Referral"
        cancelText="Cancel"
        onConfirm={handleConfirmPHC}
        onCancel={() => setReferralChildId(null)}
        isDangerous={false}
      />
    </div>
  );
};
