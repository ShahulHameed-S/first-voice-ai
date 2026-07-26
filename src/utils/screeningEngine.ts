import { RiskCategory, MuacZone, Measurement } from "../types";

export interface ScreeningResult {
  primaryResult: RiskCategory;
  combinedResult: RiskCategory;
  confidence: "High" | "Needs Verification";
  reason: string;
  recommendedActions: string[];
}

/**
 * Calculates a child's nutrition screening result using prototype-level rules.
 * 
 * NOTE: These are simplified demonstration rules for a hackathon prototype.
 * Before real-world use, they MUST be replaced with validated WHO weight-for-height 
 * and weight-for-age Z-score tables (e.g. using standard z-score calculations 
 * matching age, gender, weight, and height).
 * 
 * @param ageMonths Age of the child in months
 * @param weightKg Weight of the child in kilograms
 * @param heightCm Height of the child in centimeters
 * @param muacZone MUAC band classification (GREEN, YELLOW, RED)
 */
export function calculateScreeningResult(
  ageMonths: number,
  weightKg: number,
  heightCm: number,
  muacZone: MuacZone
): ScreeningResult {
  // Height validation (for children under 5)
  if (heightCm < 45 || heightCm > 130) {
    return {
      primaryResult: "MEASUREMENT_ERROR",
      combinedResult: "MEASUREMENT_ERROR",
      confidence: "Needs Verification",
      reason: `Height (${heightCm} cm) is outside the typical range for children under 5 (45 cm - 130 cm).`,
      recommendedActions: [
        "Correct the measurement before saving",
        "Verify units and values"
      ]
    };
  }

  // Weight validation
  if (weightKg < 2 || weightKg > 35) {
    return {
      primaryResult: "MEASUREMENT_ERROR",
      combinedResult: "MEASUREMENT_ERROR",
      confidence: "Needs Verification",
      reason: `Weight (${weightKg} kg) is outside the typical range for child screening (2 kg - 35 kg).`,
      recommendedActions: [
        "Correct the measurement before saving",
        "Verify units and values"
      ]
    };
  }

  // Primary weight screening
  let primaryResult: RiskCategory = "NORMAL";
  
  if (ageMonths >= 24) {
    if (weightKg < 9.0) {
      primaryResult = "SAM";
    } else if (weightKg < 11.5) {
      primaryResult = "MAM";
    } else {
      primaryResult = "NORMAL";
    }
  } else {
    // Under 24 months: simplified fallback
    if (weightKg < 6.0) {
      primaryResult = "SAM";
    } else if (weightKg < 8.0) {
      primaryResult = "MAM";
    } else {
      primaryResult = "NORMAL";
    }
  }

  // Combined result rules
  let combinedResult: RiskCategory = "NORMAL";
  let confidence: "High" | "Needs Verification" = "High";
  let reason = "";
  let recommendedActions: string[] = [];

  // Mappings
  if (primaryResult === "NORMAL" && muacZone === "GREEN") {
    combinedResult = "NORMAL";
    confidence = "High";
    reason = "Both primary weight-for-age screening and MUAC band indicate a normal status.";
    recommendedActions = [
      "Continue routine monitoring",
      "Record the next scheduled measurement",
      "Provide regular nutrition guidance"
    ];
  } else if (primaryResult === "MAM" && muacZone === "YELLOW") {
    combinedResult = "MAM";
    confidence = "High";
    reason = "Both primary weight screening (Possible MAM) and MUAC Yellow confirm a Moderate Acute Malnutrition status.";
    recommendedActions = [
      "Schedule a follow-up visit within seven days",
      "Inform the supervisor",
      "Review supplementary nutrition support"
    ];
  } else if (primaryResult === "SAM" && muacZone === "RED") {
    combinedResult = "SAM";
    confidence = "High";
    reason = "Both primary weight screening (Possible SAM) and MUAC Red confirm a Severe Acute Malnutrition status.";
    recommendedActions = [
      "Immediate supervisor alert",
      "Refer the child to the nearest PHC or nutrition rehabilitation service",
      "Record follow-up status"
    ];
  } else if (primaryResult === "MAM" && muacZone === "RED") {
    combinedResult = "NEEDS_RECHECK";
    confidence = "Needs Verification";
    reason = "High Risk - Mismatch: Weight indicates MAM but MUAC is Red (Severe risk). Needs urgent supervisor review and recheck.";
    recommendedActions = [
      "Repeat weight, height and MUAC measurement",
      "Check equipment and tape placement",
      "Supervisor review recommended"
    ];
  } else if (primaryResult === "SAM" && muacZone === "YELLOW") {
    combinedResult = "NEEDS_RECHECK";
    confidence = "Needs Verification";
    reason = "High Risk - Mismatch: Weight indicates SAM but MUAC is Yellow (Moderate risk). Needs urgent supervisor review and recheck.";
    recommendedActions = [
      "Repeat weight, height and MUAC measurement",
      "Check equipment and tape placement",
      "Supervisor review recommended"
    ];
  } else if (primaryResult === "NORMAL" && muacZone === "YELLOW") {
    combinedResult = "NEEDS_RECHECK";
    confidence = "Needs Verification";
    reason = "Needs Recheck: Weight screening is normal but MUAC status indicates moderate risk (Yellow).";
    recommendedActions = [
      "Repeat weight, height and MUAC measurement",
      "Check equipment and tape placement",
      "Supervisor review recommended"
    ];
  } else if (primaryResult === "NORMAL" && muacZone === "RED") {
    combinedResult = "NEEDS_RECHECK";
    confidence = "Needs Verification";
    reason = "Urgent Recheck: Weight screening is normal but MUAC status indicates severe risk (Red). Check tape placement.";
    recommendedActions = [
      "Repeat weight, height and MUAC measurement",
      "Check equipment and tape placement",
      "Supervisor review recommended"
    ];
  } else if ((primaryResult === "MAM" || primaryResult === "SAM") && muacZone === "GREEN") {
    combinedResult = "NEEDS_RECHECK";
    confidence = "Needs Verification";
    reason = "Needs Recheck: Weight screening indicates risk (MAM/SAM) but MUAC status is Green (Normal).";
    recommendedActions = [
      "Repeat weight, height and MUAC measurement",
      "Check equipment and tape placement",
      "Supervisor review recommended"
    ];
  } else {
    // Fallback error
    combinedResult = "MEASUREMENT_ERROR";
    confidence = "Needs Verification";
    reason = "Inconsistent or invalid measurement combination.";
    recommendedActions = [
      "Verify weight, height, and MUAC values",
      "Remeasure the child"
    ];
  }

  return {
    primaryResult,
    combinedResult,
    confidence,
    reason,
    recommendedActions
  };
}
