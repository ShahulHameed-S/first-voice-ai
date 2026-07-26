import { Language } from "../types";
export type { Language };

export const translations = {
  en: {
    // Navigation
    appName: "Poshan Sahayak",
    tagline: "Speak. Confirm. Protect.",
    subTagline: "A voice-first child nutrition screening and follow-up assistant for Anganwadi workers.",
    dashboard: "Home",
    children: "Children",
    recordMeasurement: "Record Visit",
    howItWorks: "How It Works",
    switchRole: "Switch Role",
    overview: "Overview",
    urgentCases: "Urgent Cases",
    allChildren: "All Children",

    // Roles and Auth
    roleSelection: "Choose Your Role to Continue",
    continueAsWorker: "Continue as Anganwadi Worker",
    continueAsSupervisor: "Continue as Supervisor / PHC Staff",
    demoDataNotice: "This application displays fictional demonstration data for hackathon evaluation only.",
    privacyFirst: "Privacy-First: Child screening data is stored securely in local device storage.",
    disclaimerText: "Poshan Sahayak is a nutrition screening prototype and is not a clinical diagnosis system.",

    // Dashboard Items
    greeting: "Vanakkam, Meena",
    centreName: "Kaveripattinam-A Center",
    online: "Online",
    offline: "Offline",
    pendingSync: "Pending Sync",
    syncRecords: "Sync Pending Records",
    totalAssigned: "Total Assigned Children",
    normalCount: "Normal",
    mamCount: "Moderate Risk (MAM)",
    samCount: "Severe Risk (SAM)",
    recheckCount: "Needs Recheck",
    recentActivity: "Recent Measurement Activity",
    urgentPanel: "Urgent Follow-Up Cases",
    noChildren: "No children found.",
    searchChild: "Search by child's name...",
    filterRisk: "All Risk Categories",
    filterWorker: "All Workers",
    filterFollowUp: "All Follow-up Statuses",

    // Table / Card labels
    childName: "Child Name",
    age: "Age",
    ageMonths: "Age (Months)",
    gender: "Gender",
    guardian: "Guardian",
    village: "Village",
    worker: "Assigned Worker",
    lastMeasured: "Last Measured",
    status: "Status",
    followUp: "Follow-up",
    action: "Action",
    viewRecord: "View Record",
    openRecord: "Open Record",

    // Measurement Wizard
    newMeasurementTitle: "New Nutrition Screening",
    stepIndicator: "Step {current} of 4",
    step1Title: "Select Child",
    step2Title: "Record Measurements",
    step3Title: "Confirm MUAC",
    step4Title: "Screening Result",
    
    // Step 2 content
    voiceEntry: "Start Voice Entry",
    demoVoiceEntry: "Use Demo Voice Input",
    manualEntry: "Manual Entry",
    listening: "Listening... Speak now.",
    speakGuide: "Speak the child’s name, age, weight, and height.",
    demoTextTitle: "Demo Voice Sentence:",
    demoText: '"Ravi, 3 years old, weight 11 kilograms, height 82 centimetres."',
    speechUnsupported: "Web Speech API is not supported in this browser or permission was denied. Please use Demo Voice Input or Manual Entry.",
    transcriptLabel: "Captured Transcript:",
    weight: "Weight (kg)",
    height: "Height (cm)",
    measureDate: "Measurement Date",
    nameLabel: "Child Name",
    ageMonthsLabel: "Age (Months)",
    genderLabel: "Gender",

    // Step 3 content
    muacTitle: "MUAC Color Zone Confirmation",
    muacGreen: "Green — Normal",
    muacYellow: "Yellow — Moderate Risk",
    muacRed: "Red — Severe Risk",
    muacSelectionGuide: "Select the color showing on the Mid-Upper Arm Circumference tape:",

    // Step 4 content
    screeningSummary: "Screening Result Summary",
    primaryResultLabel: "Primary screening category",
    muacCategoryLabel: "MUAC category",
    combinedStatusLabel: "Combined screening status",
    confidenceLabel: "Confidence level",
    reasonLabel: "Reason for result",
    recommendedActionsLabel: "Recommended Next Actions",
    disclaimerTitle: "Important Safety Disclaimer",
    saveMeasurement: "Save Measurement",

    // Risk Categories (Translated Short Names)
    NORMAL: "Normal",
    MAM: "Moderate Risk",
    SAM: "Severe Risk",
    NEEDS_RECHECK: "Needs Recheck",
    MEASUREMENT_ERROR: "Measurement Error",

    // Action buttons
    save: "Save",
    next: "Next",
    back: "Back",
    cancel: "Cancel",
    confirm: "Confirm",
    resetData: "Reset Demo Data",

    // Toast and Confirm messages
    resetConfirmTitle: "Are you sure you want to reset?",
    resetConfirmMsg: "This will delete all custom measurements, restore original sample children, and reset statuses to default.",
    syncSuccess: "Successfully synchronized {count} pending records!",
    saveSuccess: "Measurement saved successfully!",
    phcConfirmTitle: "Confirm PHC Referral",
    phcConfirmMsg: "Are you sure you want to refer this child to the Primary Health Centre (PHC)? An alert will be sent immediately.",
    statusUpdateSuccess: "Child follow-up status updated to {status}!"
  },
  ta: {
    // Navigation
    appName: "போஷன் சஹாயக்",
    tagline: "பேசுங்கள். உறுதிசெய்க. பாதுகாக்கவும்.",
    subTagline: "அங்கன்வாடி ஊழியர்களுக்கான குரல் வழி ஊட்டச்சத்து பரிசோதனை உதவியாளர்.",
    dashboard: "முகப்பு",
    children: "குழந்தைகள்",
    recordMeasurement: "வருகையை பதிவு செய்",
    howItWorks: "எப்படி செயல்படுகிறது",
    switchRole: "பங்கு மாற்றம்",
    overview: "கண்ணோட்டம்",
    urgentCases: "அவசர வழக்குகள்",
    allChildren: "அனைத்து குழந்தைகள்",

    // Roles and Auth
    roleSelection: "தொடர உங்கள் பாத்திரத்தைத் தேர்ந்தெடுக்கவும்",
    continueAsWorker: "அங்கன்வாடி ஊழியராக தொடரவும்",
    continueAsSupervisor: "மேற்பார்வையாளர் / PHC ஊழியராக தொடரவும்",
    demoDataNotice: "இந்த பயன்பாடு ஹேக்கத்தான் மதிப்பீட்டிற்காக மட்டுமே கற்பனையான விளக்கத் தரவைக் காட்டுகிறது.",
    privacyFirst: "தனியுரிமைக்கு முதலிடம்: குழந்தையின் தரவு சாதனத்தின் உள்ளூர் சேமிப்பகத்தில் பாதுகாப்பாக சேமிக்கப்படுகிறது.",
    disclaimerText: "போஷன் சஹாயக் ஒரு ஆரம்ப ஊட்டச்சத்து பரிசோதனை முன்மாதிரி மட்டுமே, இது மருத்துவ நோயறிதல் அமைப்பு அல்ல.",

    // Dashboard Items
    greeting: "வணக்கம், மீனா",
    centreName: "காவேரிப்பட்டினம்-A மையம்",
    online: "ஆன்லைன்",
    offline: "இணையமில்லை",
    pendingSync: "ஒத்திசைக்க வேண்டியவை",
    syncRecords: "பதிவுகளை ஒத்திசைக்கவும்",
    totalAssigned: "ஒதுக்கப்பட்ட மொத்த குழந்தைகள்",
    normalCount: "இயல்பு",
    mamCount: "மிதமான அபாயம் (MAM)",
    samCount: "கடுமையான அபாயம் (SAM)",
    recheckCount: "மீண்டும் சரிபார்க்கவும்",
    recentActivity: "சமீபத்திய அளவீட்டு நடவடிக்கை",
    urgentPanel: "அவசர தொடர் நடவடிக்கை வழக்குகள்",
    noChildren: "குழந்தைகள் யாரும் இல்லை.",
    searchChild: "குழந்தையின் பெயரைத் தேடுங்கள்...",
    filterRisk: "அனைத்து அபாய பிரிவுகளும்",
    filterWorker: "அனைத்து ஊழியர்களும்",
    filterFollowUp: "அனைத்து தொடர்நிலைகளும்",

    // Table / Card labels
    childName: "குழந்தையின் பெயர்",
    age: "வயது",
    ageMonths: "வயது (மாதங்கள்)",
    gender: "பாலினம்",
    guardian: "பாதுகாவலர்",
    village: "கிராமம்",
    worker: "ஒதுக்கப்பட்ட ஊழியர்",
    lastMeasured: "கடைசியாக அளவிடப்பட்டது",
    status: "நிலை",
    followUp: "தொடர் நடவடிக்கை",
    action: "செயல்",
    viewRecord: "விவரங்களைப் பார்",
    openRecord: "விவரத்தைத் திற",

    // Measurement Wizard
    newMeasurementTitle: "புதிய ஊட்டச்சத்து பரிசோதனை",
    stepIndicator: "படி {current} / 4",
    step1Title: "குழந்தையைத் தேர்ந்தெடுக்கவும்",
    step2Title: "அளவீடுகளைப் பதிவு செய்யவும்",
    step3Title: "எம்.யூ.ஏ.சி-ஐ உறுதிப்படுத்தவும்",
    step4Title: "பரிசோதனை முடிவு",
    
    // Step 2 content
    voiceEntry: "குரல் வழிப் பதிவு",
    demoVoiceEntry: "விளக்க குரல் வழிப் பதிவு",
    manualEntry: "நேரடிப் பதிவு",
    listening: "இப்போது பேசுங்கள்",
    speakGuide: "குழந்தையின் பெயர், வயது, எடை மற்றும் உயரத்தைக் கூறவும்.",
    demoTextTitle: "விளக்க குரல் வாக்கியம்:",
    demoText: '"ரவி, 3 வயது, எடை 11 கிலோ, உயரம் 82 சென்டிமீட்டர்."',
    speechUnsupported: "இந்த உலாவியில் குரல் அங்கீகாரம் இல்லை அல்லது அனுமதி மறுக்கப்பட்டது. விளக்க குரல் அல்லது நேரடிப் பதிவைப் பயன்படுத்தவும்.",
    transcriptLabel: "கைப்பற்றப்பட்ட உரை:",
    weight: "எடை (கிலோ)",
    height: "உயரம் (செ.மீ)",
    measureDate: "அளவீட்டு தேதி",
    nameLabel: "குழந்தையின் பெயர்",
    ageMonthsLabel: "வயது (மாதங்கள்)",
    genderLabel: "பாலினம்",

    // Step 3 content
    muacTitle: "எம்.யூ.ஏ.சி (MUAC) வண்ண மண்டல உறுதிப்படுத்தல்",
    muacGreen: "பச்சை — இயல்பு",
    muacYellow: "மஞ்சள் — மிதமான அபாயம்",
    muacRed: "சிகப்பு — கடுமையான அபாயம்",
    muacSelectionGuide: "கைப்பட்டையில் உள்ள வண்ணத்தை தேர்ந்தெடுக்கவும்:",

    // Step 4 content
    screeningSummary: "பரிசோதனை முடிவு சுருக்கம்",
    primaryResultLabel: "முதன்மை பரிசோதனை வகை",
    muacCategoryLabel: "எம்.யூ.ஏ.சி வகை",
    combinedStatusLabel: "ஒருங்கிணைந்த பரிசோதனை நிலை",
    confidenceLabel: "நம்பகத்தன்மை நிலை",
    reasonLabel: "முடிவுக்கான காரணம்",
    recommendedActionsLabel: "பரிந்துரைக்கப்படும் அடுத்த நடவடிக்கைகள்",
    disclaimerTitle: "முக்கிய பாதுகாப்பு எச்சரிக்கை",
    saveMeasurement: "சேமிக்கவும்",

    // Risk Categories (Translated Short Names)
    NORMAL: "இயல்பு",
    MAM: "மிதமான அபாயம்",
    SAM: "கடுமையான அபாயம்",
    NEEDS_RECHECK: "மீண்டும் சரிபார்க்கவும்",
    MEASUREMENT_ERROR: "அளவீட்டுப் பிழை",

    // Action buttons
    save: "சேமிக்கவும்",
    next: "அடுத்து",
    back: "பின்செல்",
    cancel: "ரத்து செய்",
    confirm: "உறுதிப்படுத்து",
    resetData: "தரவை மீட்டமை",

    // Toast and Confirm messages
    resetConfirmTitle: "மீட்டமைக்க விரும்புகிறீர்களா?",
    resetConfirmMsg: "இது அனைத்து புதிய அளவீடுகளையும் நீக்கி, அசல் மாதிரி தரவை மீட்டமைக்கும்.",
    syncSuccess: "வெற்றிகரமாக {count} பதிவுகள் ஒத்திசைக்கப்பட்டன!",
    saveSuccess: "அளவீடு வெற்றிகரமாக சேமிக்கப்பட்டது!",
    phcConfirmTitle: "PHC பரிந்துரையை உறுதிப்படுத்தவும்",
    phcConfirmMsg: "இக்குழந்தையை ஆரம்ப சுகாதார நிலையத்திற்கு (PHC) பரிந்துரை செய்ய விரும்புகிறீர்களா?",
    statusUpdateSuccess: "குழந்தையின் தொடர் நடவடிக்கை நிலை {status}-க்கு மாற்றப்பட்டது!"
  }
};

/**
 * Returns translated text for the current key and language.
 */
export function getTranslation(key: keyof typeof translations.en, lang: Language): string {
  const transMap = translations[lang] || translations.en;
  return transMap[key] || translations.en[key] || String(key);
}
