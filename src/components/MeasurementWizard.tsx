import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Search, 
  User, 
  Mic, 
  MicOff, 
  Check, 
  AlertTriangle, 
  AlertCircle, 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw,
  Calendar,
  Volume2,
  Clock,
  RefreshCw,
  Plus,
  Minus,
  ChevronRight
} from "lucide-react";
import { Child, MuacZone, RiskCategory, Measurement, SyncStatus } from "../types";
import { calculateScreeningResult, ScreeningResult } from "../utils/screeningEngine";
import { getTranslation, Language } from "../utils/translations";
import { StatusBadge } from "./StatusBadge";

interface MeasurementWizardProps {
  childrenData: Child[];
  activeWorker: string;
  isOffline: boolean;
  onSaveMeasurement: (childId: string, measurement: Measurement) => void;
  language: Language;
  onShowToast: (message: string, type: "success" | "error" | "info") => void;
}

export const MeasurementWizard: React.FC<MeasurementWizardProps> = ({
  childrenData,
  activeWorker,
  isOffline,
  onSaveMeasurement,
  language,
  onShowToast
}) => {
  const navigate = useNavigate();

  // Wizard Steps: 1 (Select Child), 2 (Voice/Manual Entry), 3 (MUAC selection), 4 (Result & Save)
  const [step, setStep] = useState<number>(1);

  // Step 1: Select Child
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);

  // Step 2: Voice States -> 'READY' | 'LISTENING' | 'CONFIRMING'
  const [voiceState, setVoiceState] = useState<"READY" | "LISTENING" | "CONFIRMING">("READY");
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [speechError, setSpeechError] = useState("");
  const [inputMethod, setInputMethod] = useState<"VOICE" | "DEMO_VOICE" | "MANUAL">("MANUAL");

  // Temporary Parsed States
  const [parsedName, setParsedName] = useState("");
  const [potentialMatches, setPotentialMatches] = useState<Child[]>([]);
  const [didYouMeanSelected, setDidYouMeanSelected] = useState<boolean>(false);

  // Form Fields (Controlled primarily by steppers)
  const [childName, setChildName] = useState("");
  const [childAgeMonths, setChildAgeMonths] = useState<number>(36);
  const [weight, setWeight] = useState<number>(11.0);
  const [height, setHeight] = useState<number>(82);
  const [measureDate, setMeasureDate] = useState(new Date().toISOString().split("T")[0]);

  // Step 3: MUAC States
  const [muacZone, setMuacZone] = useState<MuacZone>("GREEN");
  const [muacTimestamp, setMuacTimestamp] = useState<string>("");
  const [hasSelectedMuac, setHasSelectedMuac] = useState(false);

  // Step 4: Screening Results
  const [screeningResult, setScreeningResult] = useState<ScreeningResult | null>(null);

  // Speech Recognition Reference
  const [recognition, setRecognition] = useState<any>(null);

  // Check for reduced motion
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Filter children assigned to worker
  const workerChildren = childrenData.filter(
    (c) => c.assignedWorker.toLowerCase() === activeWorker.toLowerCase()
  );

  const filteredChildren = workerChildren.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Init speech recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.lang = "en-IN";
      rec.interimResults = false;

      rec.onstart = () => {
        setIsListening(true);
        setSpeechError("");
        setVoiceState("LISTENING");
      };

      rec.onerror = (event: any) => {
        console.error("Speech Recognition Error:", event.error);
        setSpeechError(`Speech recognition failed: ${event.error}`);
        setIsListening(false);
        setVoiceState("READY");
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setVoiceTranscript(transcript);
        parseAndPopulate(transcript, "VOICE");
      };

      setRecognition(rec);
    }
  }, []);

  const handleSelectChild = (child: Child) => {
    setSelectedChild(child);
    setChildName(child.name);
    setChildAgeMonths(child.ageMonths);
    
    // Default weight/height to child's latest historic values if they exist, or standard averages
    if (child.measurements && child.measurements.length > 0) {
      const latestHist = child.measurements[child.measurements.length - 1];
      setWeight(latestHist.weightKg);
      setHeight(latestHist.heightCm);
    } else {
      setWeight(10.0);
      setHeight(80);
    }

    setStep(2);
    setVoiceState("READY");
  };

  const handleStartVoice = () => {
    if (recognition) {
      setSpeechError("");
      setVoiceTranscript("");
      setInputMethod("VOICE");
      try {
        recognition.start();
      } catch (err) {
        console.error(err);
      }
    } else {
      setSpeechError("Voice input is not supported in this browser. Please use Demo Voice or edit manually.");
    }
  };

  const handleUseDemoVoice = () => {
    const demoText = "Ravi, 3 years old, weight 11 kilograms, height 82 centimetres.";
    setInputMethod("DEMO_VOICE");
    setVoiceTranscript(demoText);
    parseAndPopulate(demoText, "DEMO_VOICE");
    onShowToast("Demo voice transcript processed!", "info");
  };

  // Natural Language parser
  const parseAndPopulate = (text: string, method: "VOICE" | "DEMO_VOICE") => {
    const normalized = text.toLowerCase();
    
    // Parse Weight
    let extractedWeight = 11.0;
    const weightMatch = normalized.match(/weight\s*(\d+(?:\.\d+)?)/) || 
                          normalized.match(/(\d+(?:\.\d+)?)\s*(?:kg|kilogram|kilos|kilograms)/);
    if (weightMatch) {
      extractedWeight = parseFloat(weightMatch[1]) || 11.0;
      setWeight(extractedWeight);
    }

    // Parse Height
    let extractedHeight = 82;
    const heightMatch = normalized.match(/height\s*(\d+(?:\.\d+)?)/) || 
                          normalized.match(/(\d+(?:\.\d+)?)\s*(?:cm|centimetre|centimeters|centimetres)/);
    if (heightMatch) {
      extractedHeight = Math.round(parseFloat(heightMatch[1])) || 82;
      setHeight(extractedHeight);
    }

    // Parse Age
    let extractedAge = 36;
    const ageMatch = normalized.match(/(\d+)\s*years?\s*old/) || normalized.match(/(\d+)\s*years?/);
    if (ageMatch) {
      extractedAge = (parseInt(ageMatch[1]) || 3) * 12;
      setChildAgeMonths(extractedAge);
    } else {
      const ageM = normalized.match(/(\d+)\s*months?\s*old/) || normalized.match(/(\d+)\s*months?/);
      if (ageM) {
        extractedAge = parseInt(ageM[1]) || 36;
        setChildAgeMonths(extractedAge);
      }
    }

    // Parse Name & check name matching choices
    let extractedName = "";
    const nameMatch = text.match(/^([A-Za-z]+)/);
    if (nameMatch && nameMatch[1].toLowerCase() !== "weight" && nameMatch[1].toLowerCase() !== "height") {
      extractedName = nameMatch[1];
      setParsedName(extractedName);
    }

    // Evaluate matching children
    if (extractedName) {
      const matchQuery = extractedName.toLowerCase();
      // Look up matches among assigned children
      const matches = childrenData.filter(child => 
        child.name.toLowerCase().includes(matchQuery)
      );

      if (method === "DEMO_VOICE" && extractedName.toLowerCase() === "ravi") {
        // Unambiguous for Ravi demo flow
        const raviChild = childrenData.find(c => c.name.toLowerCase().includes("ravi"));
        if (raviChild) {
          setSelectedChild(raviChild);
          setChildName(raviChild.name);
          setChildAgeMonths(raviChild.ageMonths);
          setPotentialMatches([]);
        }
      } else if (matches.length > 1) {
        setPotentialMatches(matches);
        setDidYouMeanSelected(false);
      } else if (matches.length === 1) {
        setSelectedChild(matches[0]);
        setChildName(matches[0].name);
        setChildAgeMonths(matches[0].ageMonths);
        setPotentialMatches([]);
      } else {
        // No matches found, let them select child
        setPotentialMatches([]);
      }
    }

    setVoiceState("CONFIRMING");
  };

  const handleNextStep2 = () => {
    // Basic checks
    if (!childName) {
      onShowToast("Child name must be specified", "error");
      return;
    }
    if (childAgeMonths <= 0) {
      onShowToast("Age must be positive months", "error");
      return;
    }
    if (weight <= 0) {
      onShowToast("Weight must be positive", "error");
      return;
    }
    if (height <= 0) {
      onShowToast("Height must be positive", "error");
      return;
    }
    setStep(3);
  };

  // Step 3 MUAC Selector
  const handleSelectMuac = (zone: MuacZone) => {
    setMuacZone(zone);
    setHasSelectedMuac(true);

    // Capture time
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMuacTimestamp(`Recorded at ${time}`);
  };

  const handleNextStep3 = () => {
    if (!hasSelectedMuac) {
      onShowToast("Please select a MUAC color tape confirmation", "error");
      return;
    }

    // Run screening rules engine
    const result = calculateScreeningResult(childAgeMonths, weight, height, muacZone);
    setScreeningResult(result);
    setStep(4);
  };

  const handleSave = () => {
    if (!selectedChild || !screeningResult) return;

    const newMeasurement: Measurement = {
      id: `M-${Date.now()}`,
      childId: selectedChild.id,
      date: measureDate,
      weightKg: weight,
      heightCm: height,
      muacZone: muacZone,
      primaryResult: screeningResult.primaryResult,
      combinedResult: screeningResult.combinedResult,
      confidence: screeningResult.confidence,
      reason: screeningResult.reason,
      recommendedActions: screeningResult.recommendedActions,
      transcript: inputMethod !== "MANUAL" ? voiceTranscript : undefined,
      inputMethod: inputMethod,
      syncStatus: isOffline ? "PENDING_SYNC" as SyncStatus : "SYNCED" as SyncStatus
    };

    onSaveMeasurement(selectedChild.id, newMeasurement);
    
    const msg = isOffline 
      ? (language === "ta" ? "அளவீடு ஆஃப்லைனில் சேமிக்கப்பட்டது!" : "Measurement saved offline! Stored safely on this device.")
      : getTranslation("saveSuccess", language);
    onShowToast(msg, "success");

    navigate("/worker");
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

  return (
    <div className="max-w-md mx-auto space-y-6">
      
      {/* 1. Header with steps indicator */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-2xs space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black text-slate-800 tracking-wide uppercase">
            {getTranslation("newMeasurementTitle", language)}
          </h2>
          <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
            {getTranslation("stepIndicator", language).replace("{current}", String(step))}
          </span>
        </div>
        
        {/* Progress bar */}
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
          <div 
            className="h-full bg-brand-primary transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* STEP 1: Select Child */}
      {step === 1 && (
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-4">
          <h3 className="text-base font-black text-slate-900 leading-tight">
            {language === "ta" ? "சோதனைக்கு குழந்தையைத் தேர்ந்தெடுக்கவும்" : "Select Child for Screening"}
          </h3>

          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder={getTranslation("searchChild", language)}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-primary placeholder-slate-400 font-semibold"
            />
          </div>

          <div className="divide-y divide-slate-100 max-h-[300px] overflow-y-auto pr-1">
            {filteredChildren.length === 0 ? (
              <div className="py-10 text-center text-slate-400">
                <p className="text-xs font-bold">{getTranslation("noChildren", language)}</p>
              </div>
            ) : (
              filteredChildren.map((child) => (
                <button
                  key={child.id}
                  onClick={() => handleSelectChild(child)}
                  className="w-full py-3 px-2 flex items-center justify-between text-left hover:bg-slate-50 rounded-xl transition-all group cursor-pointer btn-active-state"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-bg text-brand-primary border border-slate-200 font-black flex items-center justify-center text-xs">
                      {child.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-slate-900 leading-tight">
                        {child.name}
                      </p>
                      <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                        Age: {child.ageMonths} M | Worker: {child.assignedWorker}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* STEP 2: Record Measurements (Separated voice states) */}
      {step === 2 && selectedChild && (
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span className="text-[9px] bg-slate-100 px-1.5 py-0.5 rounded font-bold text-slate-500 uppercase tracking-wider">{selectedChild.id}</span>
              <h3 className="text-base font-black text-slate-900 mt-1">{selectedChild.name}</h3>
            </div>
            <button
              onClick={() => setStep(1)}
              className="text-xs font-bold text-slate-500 hover:text-slate-700 cursor-pointer"
            >
              Change
            </button>
          </div>

          {/* VOICE STATE 1: READY */}
          {voiceState === "READY" && (
            <div className="flex flex-col items-center justify-center py-6 space-y-6 text-center">
              <div>
                <p className="text-base font-black text-slate-950">
                  {language === "ta" ? "குழந்தையின் வயது, எடை மற்றும் உயரத்தைக் கூறவும்." : "Speak the child's age, weight and height."}
                </p>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">
                  {language === "ta" ? "மண்ணின் மொழியில் இயற்கை வரிகளாகப் பேசவும்" : "Speak naturally in local language"}
                </p>
              </div>

              {/* Giant Microphone button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={handleStartVoice}
                  className="w-24 h-24 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-lg cursor-pointer transition-all hover:bg-brand-primary-hover active:scale-95 btn-active-state z-10 relative"
                  aria-label="Start Voice Recording"
                >
                  <Mic className="w-10 h-10" />
                </button>
                {!prefersReducedMotion && (
                  <div className="absolute inset-0 w-24 h-24 bg-brand-primary rounded-full scale-125 opacity-20 animate-ping" />
                )}
              </div>

              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {language === "ta" ? "ஒரு முறை தட்டி இயற்கையாகப் பேசவும்" : "Tap once and speak naturally"}
              </span>

              {/* Demo voice options */}
              <div className="w-full space-y-3 pt-4 border-t border-slate-100">
                <div className="text-xs text-slate-500 p-2.5 bg-slate-50 border border-slate-150 rounded-xl leading-relaxed text-left">
                  <span className="font-bold text-slate-700 block mb-1">Presenter Demo Phrase:</span>
                  <span className="italic">"Ravi, 3 years old, weight 11 kilograms, height 82 centimetres."</span>
                </div>
                
                <button
                  type="button"
                  onClick={handleUseDemoVoice}
                  className="w-full py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer btn-active-state"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{getTranslation("demoVoiceEntry", language)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setVoiceState("CONFIRMING")}
                  className="text-xs font-bold text-brand-primary hover:underline cursor-pointer block mx-auto pt-1"
                >
                  Skip to manual form entry
                </button>
              </div>
            </div>
          )}

          {/* VOICE STATE 2: LISTENING */}
          {voiceState === "LISTENING" && (
            <div className="flex flex-col items-center justify-center py-8 space-y-6 text-center">
              <div>
                <p className="text-base font-black text-rose-600 tracking-wide animate-pulse">
                  {getTranslation("listening", language)}
                </p>
                <p className="text-[11px] text-slate-400 font-semibold mt-1">
                  Say name, age, weight, and height...
                </p>
              </div>

              {/* Audio Wave representation (respect reduced motion) */}
              <div className="flex items-center gap-1.5 h-12 justify-center">
                {[1, 2, 3, 4, 5].map((bar) => (
                  <span
                    key={bar}
                    className={`w-1.5 bg-brand-primary rounded-full transition-all ${
                      prefersReducedMotion ? "h-6" : `h-6 animate-pulse`
                    }`}
                    style={{ 
                      animationDelay: prefersReducedMotion ? "0" : `${bar * 150}ms`,
                      height: `${(bar % 2 === 0 ? 12 : 28)}px`
                    }}
                  />
                ))}
              </div>

              {/* Stop button */}
              <button
                type="button"
                onClick={() => recognition && recognition.stop()}
                className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-sm flex items-center gap-1.5 cursor-pointer btn-active-state shadow-sm"
              >
                <MicOff className="w-4 h-4" />
                <span>Stop Listening</span>
              </button>
            </div>
          )}

          {/* VOICE STATE 3: CONFIRMING */}
          {voiceState === "CONFIRMING" && (
            <div className="space-y-5">
              
              {/* Partial Name Match choices */}
              {potentialMatches.length > 1 && !didYouMeanSelected && (
                <div className="bg-amber-50/50 border border-amber-250 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Did you mean?
                  </h4>
                  <div className="flex flex-col gap-2">
                    {potentialMatches.map((match) => (
                      <button
                        key={match.id}
                        type="button"
                        onClick={() => {
                          setSelectedChild(match);
                          setChildName(match.name);
                          setChildAgeMonths(match.ageMonths);
                          setDidYouMeanSelected(true);
                        }}
                        className="w-full p-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-extrabold text-xs rounded-xl flex items-center justify-between cursor-pointer btn-active-state"
                      >
                        <span>{match.name} ({match.ageMonths} M)</span>
                        <ChevronRight className="w-4 h-4 text-slate-450" />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setDidYouMeanSelected(true)}
                      className="text-xs font-bold text-slate-500 hover:underline pt-1 self-start cursor-pointer"
                    >
                      None of these (Edit manually below)
                    </button>
                  </div>
                </div>
              )}

              <h4 className="text-md font-black text-slate-900">
                {language === "ta" ? "இது சரியா?" : "Is this correct?"}
              </h4>

              {/* Giant Numeric Steppers without Keyboard */}
              <div className="space-y-4 font-bold text-slate-800">
                
                {/* Name */}
                <div className="flex justify-between items-center gap-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Child Name</span>
                  <input
                    type="text"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    className="px-3 py-2 border border-slate-200 rounded-xl text-xs font-extrabold bg-slate-50 text-right w-44 focus:outline-none"
                    placeholder="Tap to enter name"
                  />
                </div>

                {/* Age Months Stepper */}
                <div className="flex justify-between items-center gap-3">
                  <div>
                    <span className="text-xs font-bold text-slate-450 block">Age (Months)</span>
                    <span className="text-[10px] text-slate-400 font-semibold">{Math.floor(childAgeMonths / 12)} Yr {childAgeMonths % 12} Mo</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl p-0.5 border border-slate-200 select-none">
                    <button
                      type="button"
                      onClick={() => setChildAgeMonths(prev => Math.max(1, prev - 1))}
                      className="w-10 h-10 bg-white hover:bg-slate-50 text-slate-800 rounded-lg flex items-center justify-center font-bold text-lg cursor-pointer btn-active-state border border-slate-200/50"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-extrabold text-slate-950">{childAgeMonths}</span>
                    <button
                      type="button"
                      onClick={() => setChildAgeMonths(prev => Math.min(60, prev + 1))}
                      className="w-10 h-10 bg-white hover:bg-slate-50 text-slate-800 rounded-lg flex items-center justify-center font-bold text-lg cursor-pointer btn-active-state border border-slate-200/50"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Weight Stepper */}
                <div className="flex justify-between items-center gap-3">
                  <span className="text-xs font-bold text-slate-450 block">Weight (kg)</span>
                  <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl p-0.5 border border-slate-200 select-none">
                    <button
                      type="button"
                      onClick={() => setWeight(prev => parseFloat(Math.max(2.0, prev - 0.1).toFixed(1)))}
                      className="w-10 h-10 bg-white hover:bg-slate-50 text-slate-800 rounded-lg flex items-center justify-center font-bold text-lg cursor-pointer btn-active-state border border-slate-200/50"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center text-sm font-extrabold text-slate-950">{weight.toFixed(1)}</span>
                    <button
                      type="button"
                      onClick={() => setWeight(prev => parseFloat(Math.min(35.0, prev + 0.1).toFixed(1)))}
                      className="w-10 h-10 bg-white hover:bg-slate-50 text-slate-800 rounded-lg flex items-center justify-center font-bold text-lg cursor-pointer btn-active-state border border-slate-200/50"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Height Stepper */}
                <div className="flex justify-between items-center gap-3">
                  <span className="text-xs font-bold text-slate-450 block">Height (cm)</span>
                  <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl p-0.5 border border-slate-200 select-none">
                    <button
                      type="button"
                      onClick={() => setHeight(prev => Math.max(45, prev - 1))}
                      className="w-10 h-10 bg-white hover:bg-slate-50 text-slate-800 rounded-lg flex items-center justify-center font-bold text-lg cursor-pointer btn-active-state border border-slate-200/50"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-extrabold text-slate-950">{height}</span>
                    <button
                      type="button"
                      onClick={() => setHeight(prev => Math.min(130, prev + 1))}
                      className="w-10 h-10 bg-white hover:bg-slate-50 text-slate-800 rounded-lg flex items-center justify-center font-bold text-lg cursor-pointer btn-active-state border border-slate-200/50"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Date */}
                <div className="flex justify-between items-center gap-3 border-t border-slate-105 pt-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Date</span>
                  <input
                    type="date"
                    value={measureDate}
                    onChange={(e) => setMeasureDate(e.target.value)}
                    className="px-3 py-2 border border-slate-200 rounded-xl text-xs font-extrabold bg-slate-50 focus:outline-none text-right cursor-pointer"
                  />
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex flex-col gap-3 pt-5 border-t border-slate-100">
                <button
                  onClick={handleNextStep2}
                  className="w-full py-4 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-2xl font-black text-base shadow-sm cursor-pointer btn-active-state text-center"
                >
                  {getTranslation("confirm", language)} & {getTranslation("next", language)}
                </button>
                
                <button
                  type="button"
                  onClick={() => {
                    setVoiceState("READY");
                    setPotentialMatches([]);
                  }}
                  className="w-full py-3 border border-slate-200 text-slate-600 rounded-2xl font-extrabold text-xs cursor-pointer btn-active-state text-center bg-white"
                >
                  Re-record voice parameters
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STEP 3: Confirm MUAC */}
      {step === 3 && selectedChild && (
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-black text-slate-900">
              {language === "ta" ? "அளவுக் கயிறு எந்த நிறத்தைக் காட்டியது?" : "What colour did the tape show?"}
            </h3>
            <p className="text-xs text-slate-500 mt-1 font-semibold">
              Check the color overlap point on the child's upper left arm ribbon:
            </p>
          </div>

          {/* LargeStacked options - minimum height 72px */}
          <div className="flex flex-col gap-3">
            
            {/* Green option */}
            <button
              type="button"
              onClick={() => handleSelectMuac("GREEN")}
              className={`min-h-[72px] p-4 border-2 rounded-2xl flex items-center justify-between gap-3 text-left transition-all cursor-pointer btn-active-state ${
                muacZone === "GREEN" && hasSelectedMuac
                  ? "bg-emerald-50 border-emerald-600 shadow-md shadow-emerald-500/10"
                  : "bg-white border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-emerald-500 border-2 border-white shadow-xs" />
                <div>
                  <h4 className="font-extrabold text-sm text-emerald-900 leading-snug">{getTranslation("muacGreen", language).split(" — ")[1]}</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Normal screening indication</p>
                </div>
              </div>
              {muacZone === "GREEN" && hasSelectedMuac && (
                <Check className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
            </button>

            {/* Yellow option */}
            <button
              type="button"
              onClick={() => handleSelectMuac("YELLOW")}
              className={`min-h-[72px] p-4 border-2 rounded-2xl flex items-center justify-between gap-3 text-left transition-all cursor-pointer btn-active-state ${
                muacZone === "YELLOW" && hasSelectedMuac
                  ? "bg-yellow-50 border-yellow-500 shadow-md shadow-yellow-500/10"
                  : "bg-white border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-yellow-400 border-2 border-white shadow-xs" />
                <div>
                  <h4 className="font-extrabold text-sm text-yellow-900 leading-snug">{getTranslation("muacYellow", language).split(" — ")[1]}</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Moderate risk (MAM) indication</p>
                </div>
              </div>
              {muacZone === "YELLOW" && hasSelectedMuac && (
                <Check className="w-5 h-5 text-yellow-600 shrink-0" />
              )}
            </button>

            {/* Red option */}
            <button
              type="button"
              onClick={() => handleSelectMuac("RED")}
              className={`min-h-[72px] p-4 border-2 rounded-2xl flex items-center justify-between gap-3 text-left transition-all cursor-pointer btn-active-state ${
                muacZone === "RED" && hasSelectedMuac
                  ? "bg-rose-50 border-rose-600 shadow-md shadow-rose-500/10"
                  : "bg-white border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-rose-500 border-2 border-white shadow-xs" />
                <div>
                  <h4 className="font-extrabold text-sm text-rose-900 leading-snug">{getTranslation("muacRed", language).split(" — ")[1]}</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">Severe risk (SAM) indication</p>
                </div>
              </div>
              {muacZone === "RED" && hasSelectedMuac && (
                <Check className="w-5 h-5 text-rose-600 shrink-0" />
              )}
            </button>
          </div>

          {/* Selection feedback chip */}
          {hasSelectedMuac && (
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full text-xs font-bold border border-slate-200">
                <Clock className="w-3.5 h-3.5" />
                <span>{muacTimestamp}</span>
              </span>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setStep(2)}
              className="px-4 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer btn-active-state"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{getTranslation("back", language)}</span>
            </button>

            <button
              onClick={handleNextStep3}
              disabled={!hasSelectedMuac}
              className={`px-5 py-2.5 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-xs btn-active-state ${
                hasSelectedMuac 
                  ? "bg-brand-primary hover:bg-brand-primary-hover text-white border border-brand-primary" 
                  : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
              }`}
            >
              <span>{language === "ta" ? "முடிவை காண்க" : "View Screening Result"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Review Result & Save */}
      {step === 4 && selectedChild && screeningResult && (
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-2xs space-y-6">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <h3 className="text-base font-black text-slate-900">
              {getTranslation("screeningSummary", language)}
            </h3>
            <span className="text-xs bg-slate-100 px-2 py-0.5 rounded font-bold text-slate-500">{measureDate}</span>
          </div>

          <div className="space-y-4">
            
            {/* 1. Combined Screening Result (Most prominent item at the top) */}
            <div className="text-center p-5 rounded-2xl border-2 space-y-2 bg-slate-50 border-slate-250">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Combined Screening Result</span>
              <StatusBadge status={screeningResult.combinedResult} lang={language} size="lg" />
            </div>

            {/* 2 & 3. Signal comparison blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-slate-700">
              
              {/* Growth Signal */}
              <div className="bg-slate-50/50 p-4 border border-slate-200 rounded-xl space-y-1">
                <span className="text-[10px] text-slate-450 uppercase tracking-wide block font-bold">Growth Measurement</span>
                <p className="text-sm font-black text-slate-900">{screeningResult.primaryResult}</p>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">W: {weight} kg | H: {height} cm</p>
              </div>

              {/* MUAC Signal */}
              <div className="bg-slate-50/50 p-4 border border-slate-200 rounded-xl space-y-1">
                <span className="text-[10px] text-slate-450 uppercase tracking-wide block font-bold">MUAC Tape Status</span>
                <p className="text-sm font-black text-slate-900">{muacZone} zone</p>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Categorized: {muacZone === "GREEN" ? "Normal" : muacZone === "YELLOW" ? "Moderate" : "Severe"}</p>
              </div>
            </div>

            {/* 4. Reasoning Detail explanation */}
            <div className="p-4 bg-emerald-50/20 border border-emerald-100 rounded-xl text-xs font-semibold leading-normal text-slate-750">
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block mb-0.5">Rules Engine Explanation</span>
              {screeningResult.reason}
            </div>

            {/* 5. One clear recommended next action card */}
            <div className="border border-brand-primary/20 bg-brand-bg/50 p-4 rounded-xl">
              <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider block">Recommended Action</span>
              <p className="text-base font-black text-slate-900 mt-1 leading-snug">
                {getPrimaryAction(screeningResult.combinedResult)}
              </p>
              
              <ul className="mt-3.5 space-y-1.5 text-xs text-slate-650 font-semibold border-t border-slate-200/50 pt-2.5">
                {screeningResult.recommendedActions.map((act, index) => (
                  <li key={index} className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 7. Screening Disclaimer message */}
            <div className="text-[10px] text-amber-900 bg-amber-50 border border-amber-250 p-3.5 rounded-xl leading-normal font-semibold">
              <strong>Medical Disclaimer:</strong> {getTranslation("disclaimerText", language)} Always verify clinical findings before intervention.
            </div>
          </div>

          {/* 6. Save Visit actions */}
          <div className="flex justify-between pt-5 border-t border-slate-100">
            <button
              onClick={() => setStep(3)}
              className="px-4 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer btn-active-state bg-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{getTranslation("back", language)}</span>
            </button>

            <button
              onClick={handleSave}
              className="px-6 py-3 bg-brand-primary hover:bg-brand-primary-hover text-white font-black rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md transition-all btn-active-state"
            >
              <span>{getTranslation("save", language)} {getTranslation("recordMeasurement", language)}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
