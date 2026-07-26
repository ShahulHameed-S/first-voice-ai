import { Child, Measurement } from "../types";

export const SAMPLE_CHILDREN: Child[] = [
  {
    id: "CHILD-001",
    name: "Ravi Kumar",
    ageMonths: 36,
    gender: "Male",
    village: "Kaveripattinam",
    guardianName: "Sundar Kumar",
    assignedWorker: "Meena",
    currentStatus: "MAM",
    followUpStatus: "PENDING",
    measurements: [
      {
        id: "M-101",
        childId: "CHILD-001",
        date: "2026-05-15",
        weightKg: 10.2,
        heightCm: 80,
        muacZone: "YELLOW",
        primaryResult: "MAM",
        combinedResult: "MAM",
        confidence: "High",
        reason: "Weight (10.2kg) is in MAM range (9kg to 11.5kg) for age >= 24m. MUAC is Yellow.",
        recommendedActions: [
          "Schedule a follow-up visit within seven days",
          "Inform the supervisor",
          "Review supplementary nutrition support"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      },
      {
        id: "M-102",
        childId: "CHILD-001",
        date: "2026-06-15",
        weightKg: 10.6,
        heightCm: 81,
        muacZone: "YELLOW",
        primaryResult: "MAM",
        combinedResult: "MAM",
        confidence: "High",
        reason: "Weight (10.6kg) is in MAM range (9kg to 11.5kg) for age >= 24m. MUAC is Yellow.",
        recommendedActions: [
          "Schedule a follow-up visit within seven days",
          "Inform the supervisor",
          "Review supplementary nutrition support"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      },
      {
        id: "M-103",
        childId: "CHILD-001",
        date: "2026-07-15",
        weightKg: 11.0,
        heightCm: 82,
        muacZone: "YELLOW",
        primaryResult: "MAM",
        combinedResult: "MAM",
        confidence: "High",
        reason: "Weight (11kg) is in MAM range (9kg to 11.5kg) for age >= 24m. MUAC is Yellow.",
        recommendedActions: [
          "Schedule a follow-up visit within seven days",
          "Inform the supervisor",
          "Review supplementary nutrition support"
        ],
        inputMethod: "VOICE",
        transcript: "Ravi, 3 years old, weight 11 kilograms, height 82 centimetres",
        syncStatus: "SYNCED"
      }
    ]
  },
  {
    id: "CHILD-002",
    name: "Aisha Banu",
    ageMonths: 28,
    gender: "Female",
    village: "Kaveripattinam",
    guardianName: "Rahim Banu",
    assignedWorker: "Meena",
    currentStatus: "SAM",
    followUpStatus: "PENDING",
    measurements: [
      {
        id: "M-201",
        childId: "CHILD-002",
        date: "2026-06-10",
        weightKg: 8.9,
        heightCm: 75.5,
        muacZone: "YELLOW",
        primaryResult: "SAM",
        combinedResult: "NEEDS_RECHECK",
        confidence: "Needs Verification",
        reason: "Weight (8.9kg) is below 9kg (SAM range) for age >= 24m, but MUAC is Yellow (MAM). Needs verification.",
        recommendedActions: [
          "Repeat weight, height and MUAC measurement",
          "Check equipment and tape placement",
          "Supervisor review recommended"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      },
      {
        id: "M-202",
        childId: "CHILD-002",
        date: "2026-07-12",
        weightKg: 8.6,
        heightCm: 76.0,
        muacZone: "RED",
        primaryResult: "SAM",
        combinedResult: "SAM",
        confidence: "High",
        reason: "Weight (8.6kg) is below 9kg (SAM range) for age >= 24m. MUAC is Red.",
        recommendedActions: [
          "Immediate supervisor alert",
          "Refer the child to the nearest PHC or nutrition rehabilitation service",
          "Record follow-up status"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      }
    ]
  },
  {
    id: "CHILD-003",
    name: "Kavin Raj",
    ageMonths: 48,
    gender: "Male",
    village: "Kaveripattinam",
    guardianName: "Rajasekar M",
    assignedWorker: "Meena",
    currentStatus: "NORMAL",
    followUpStatus: "NOT_REQUIRED",
    measurements: [
      {
        id: "M-301",
        childId: "CHILD-003",
        date: "2026-05-20",
        weightKg: 14.8,
        heightCm: 97.0,
        muacZone: "GREEN",
        primaryResult: "NORMAL",
        combinedResult: "NORMAL",
        confidence: "High",
        reason: "Weight and height are in normal range. MUAC is Green.",
        recommendedActions: [
          "Continue routine monitoring",
          "Record the next scheduled measurement",
          "Provide regular nutrition guidance"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      },
      {
        id: "M-302",
        childId: "CHILD-003",
        date: "2026-07-20",
        weightKg: 15.2,
        heightCm: 98.0,
        muacZone: "GREEN",
        primaryResult: "NORMAL",
        combinedResult: "NORMAL",
        confidence: "High",
        reason: "Weight and height are in normal range. MUAC is Green.",
        recommendedActions: [
          "Continue routine monitoring",
          "Record the next scheduled measurement",
          "Provide regular nutrition guidance"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      }
    ]
  },
  {
    id: "CHILD-004",
    name: "Priya S",
    ageMonths: 32,
    gender: "Female",
    village: "Vellore",
    guardianName: "Saravanan K",
    assignedWorker: "Lakshmi",
    currentStatus: "MAM",
    followUpStatus: "PENDING",
    measurements: [
      {
        id: "M-401",
        childId: "CHILD-004",
        date: "2026-06-05",
        weightKg: 10.0,
        heightCm: 82.0,
        muacZone: "YELLOW",
        primaryResult: "MAM",
        combinedResult: "MAM",
        confidence: "High",
        reason: "Weight (10.0kg) is in MAM range (9kg to 11.5kg) for age >= 24m. MUAC is Yellow.",
        recommendedActions: [
          "Schedule a follow-up visit within seven days",
          "Inform the supervisor",
          "Review supplementary nutrition support"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      },
      {
        id: "M-402",
        childId: "CHILD-004",
        date: "2026-07-08",
        weightKg: 10.2,
        heightCm: 83.0,
        muacZone: "YELLOW",
        primaryResult: "MAM",
        combinedResult: "MAM",
        confidence: "High",
        reason: "Weight (10.2kg) is in MAM range (9kg to 11.5kg) for age >= 24m. MUAC is Yellow.",
        recommendedActions: [
          "Schedule a follow-up visit within seven days",
          "Inform the supervisor",
          "Review supplementary nutrition support"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      }
    ]
  },
  {
    id: "CHILD-005",
    name: "Arjun M",
    ageMonths: 42,
    gender: "Male",
    village: "Vellore",
    guardianName: "Manikandan A",
    assignedWorker: "Lakshmi",
    currentStatus: "NEEDS_RECHECK",
    followUpStatus: "PENDING",
    measurements: [
      {
        id: "M-501",
        childId: "CHILD-005",
        date: "2026-05-12",
        weightKg: 9.2,
        heightCm: 87.0,
        muacZone: "YELLOW",
        primaryResult: "MAM",
        combinedResult: "MAM",
        confidence: "High",
        reason: "Weight in MAM range. MUAC Yellow.",
        recommendedActions: [
          "Schedule a follow-up visit within seven days",
          "Inform the supervisor",
          "Review supplementary nutrition support"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      },
      {
        id: "M-502",
        childId: "CHILD-005",
        date: "2026-07-14",
        weightKg: 8.8,
        heightCm: 88.0,
        muacZone: "YELLOW",
        primaryResult: "SAM",
        combinedResult: "NEEDS_RECHECK",
        confidence: "Needs Verification",
        reason: "Weight (8.8kg) is below 9kg (SAM range) for age >= 24m, but MUAC is Yellow (MAM). Needs verification.",
        recommendedActions: [
          "Repeat weight, height and MUAC measurement",
          "Check equipment and tape placement",
          "Supervisor review recommended"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      }
    ]
  },
  {
    id: "CHILD-006",
    name: "Fathima N",
    ageMonths: 24,
    gender: "Female",
    village: "Vellore",
    guardianName: "Nazeer Ahmed",
    assignedWorker: "Lakshmi",
    currentStatus: "NORMAL",
    followUpStatus: "NOT_REQUIRED",
    measurements: [
      {
        id: "M-601",
        childId: "CHILD-006",
        date: "2026-06-18",
        weightKg: 11.8,
        heightCm: 83.0,
        muacZone: "GREEN",
        primaryResult: "NORMAL",
        combinedResult: "NORMAL",
        confidence: "High",
        reason: "Weight and height are in normal range. MUAC is Green.",
        recommendedActions: [
          "Continue routine monitoring",
          "Record the next scheduled measurement",
          "Provide regular nutrition guidance"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      },
      {
        id: "M-602",
        childId: "CHILD-006",
        date: "2026-07-18",
        weightKg: 12.1,
        heightCm: 84.0,
        muacZone: "GREEN",
        primaryResult: "NORMAL",
        combinedResult: "NORMAL",
        confidence: "High",
        reason: "Weight and height are in normal range. MUAC is Green.",
        recommendedActions: [
          "Continue routine monitoring",
          "Record the next scheduled measurement",
          "Provide regular nutrition guidance"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      }
    ]
  },
  {
    id: "CHILD-007",
    name: "Deepa R",
    ageMonths: 54,
    gender: "Female",
    village: "Dharmapuri",
    guardianName: "Ramesh P",
    assignedWorker: "Selvi",
    currentStatus: "NORMAL",
    followUpStatus: "NOT_REQUIRED",
    measurements: [
      {
        id: "M-701",
        childId: "CHILD-007",
        date: "2026-04-10",
        weightKg: 15.8,
        heightCm: 102.0,
        muacZone: "GREEN",
        primaryResult: "NORMAL",
        combinedResult: "NORMAL",
        confidence: "High",
        reason: "Weight and height are in normal range. MUAC is Green.",
        recommendedActions: [
          "Continue routine monitoring",
          "Record the next scheduled measurement",
          "Provide regular nutrition guidance"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      },
      {
        id: "M-702",
        childId: "CHILD-007",
        date: "2026-07-05",
        weightKg: 16.4,
        heightCm: 104.0,
        muacZone: "GREEN",
        primaryResult: "NORMAL",
        combinedResult: "NORMAL",
        confidence: "High",
        reason: "Weight and height are in normal range. MUAC is Green.",
        recommendedActions: [
          "Continue routine monitoring",
          "Record the next scheduled measurement",
          "Provide regular nutrition guidance"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      }
    ]
  },
  {
    id: "CHILD-008",
    name: "Imran K",
    ageMonths: 30,
    gender: "Male",
    village: "Dharmapuri",
    guardianName: "Kamal B",
    assignedWorker: "Selvi",
    currentStatus: "NEEDS_RECHECK",
    followUpStatus: "PENDING",
    measurements: [
      {
        id: "M-801",
        childId: "CHILD-008",
        date: "2026-05-02",
        weightKg: 10.2,
        heightCm: 79.0,
        muacZone: "RED",
        primaryResult: "MAM",
        combinedResult: "NEEDS_RECHECK",
        confidence: "Needs Verification",
        reason: "Weight in MAM range (9 to 11.5kg) but MUAC is Red (SAM). High mismatch risk, needs recheck.",
        recommendedActions: [
          "Repeat weight, height and MUAC measurement",
          "Check equipment and tape placement",
          "Supervisor review recommended"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      },
      {
        id: "M-802",
        childId: "CHILD-008",
        date: "2026-07-02",
        weightKg: 10.6,
        heightCm: 80.0,
        muacZone: "RED",
        primaryResult: "MAM",
        combinedResult: "NEEDS_RECHECK",
        confidence: "Needs Verification",
        reason: "Weight (10.6kg) is in MAM range (9kg to 11.5kg) for age >= 24m, but MUAC is Red.",
        recommendedActions: [
          "Repeat weight, height and MUAC measurement",
          "Check equipment and tape placement",
          "Supervisor review recommended"
        ],
        inputMethod: "MANUAL",
        syncStatus: "SYNCED"
      }
    ]
  }
];
