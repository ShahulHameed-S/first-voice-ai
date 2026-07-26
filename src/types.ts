export type Language = "en" | "ta";

export type RiskCategory =
  | "NORMAL"
  | "MAM"
  | "SAM"
  | "NEEDS_RECHECK"
  | "MEASUREMENT_ERROR";

export type MuacZone = "GREEN" | "YELLOW" | "RED";

export type SyncStatus = "SYNCED" | "PENDING_SYNC";

export type FollowUpStatus =
  | "NOT_REQUIRED"
  | "PENDING"
  | "SCHEDULED"
  | "REFERRED_TO_PHC"
  | "REVIEWED";

export interface Child {
  id: string;
  name: string;
  ageMonths: number;
  gender: "Male" | "Female" | "Other";
  village: string;
  guardianName: string;
  assignedWorker: string;
  currentStatus: RiskCategory;
  followUpStatus: FollowUpStatus;
  measurements: Measurement[];
}

export interface Measurement {
  id: string;
  childId: string;
  date: string;
  weightKg: number;
  heightCm: number;
  muacZone: MuacZone;
  primaryResult: RiskCategory;
  combinedResult: RiskCategory;
  confidence: "High" | "Needs Verification";
  reason: string;
  recommendedActions: string[];
  transcript?: string;
  inputMethod: "VOICE" | "DEMO_VOICE" | "MANUAL";
  syncStatus: SyncStatus;
}
