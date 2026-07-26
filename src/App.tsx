import { useState, useEffect } from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { Toast } from "./components/Toast";

// Pages
import { LandingPage } from "./pages/LandingPage";
import { WorkerDashboard } from "./pages/WorkerDashboard";
import { ChildrenPage } from "./pages/ChildrenPage";
import { ChildDetailsPage } from "./pages/ChildDetailsPage";
import { SupervisorDashboard } from "./pages/SupervisorDashboard";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { MeasurementWizard } from "./components/MeasurementWizard";
import { MorePage } from "./pages/MorePage";

// Types & Utils
import { Child, Measurement, FollowUpStatus, Language } from "./types";
import { 
  loadChildren, 
  saveChildren, 
  addMeasurement, 
  updateChildFollowUp, 
  syncPendingMeasurements, 
  getPendingSyncCount, 
  resetDemoData,
  getStoredLanguage,
  saveStoredLanguage,
  getStoredOfflineMode,
  saveStoredOfflineMode
} from "./utils/localStorage";

function App() {
  // Global States
  const [childrenData, setChildrenData] = useState<Child[]>([]);
  const [language, setLanguage] = useState<Language>("en");
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [pendingSyncCount, setPendingSyncCount] = useState<number>(0);
  const [role, setRole] = useState<"WORKER" | "SUPERVISOR" | "LANDING">("LANDING");
  
  // Toast Notification state
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  // Initialize and Sync on load
  useEffect(() => {
    // Load Children
    const data = loadChildren();
    setChildrenData(data);

    // Load Prefs
    setLanguage(getStoredLanguage());
    setIsOffline(getStoredOfflineMode());
    
    // Sync counter
    setPendingSyncCount(getPendingSyncCount());

    // Restore Role based on URL path
    const hash = window.location.hash;
    const storedRole = localStorage.getItem("poshan_vaani_active_role") as any;
    
    if (hash.includes("/worker")) {
      setRole("WORKER");
      localStorage.setItem("poshan_vaani_active_role", "WORKER");
    } else if (hash.includes("/supervisor")) {
      setRole("SUPERVISOR");
      localStorage.setItem("poshan_vaani_active_role", "SUPERVISOR");
    } else if (hash.includes("/children/") || hash.includes("/how-it-works")) {
      setRole(storedRole || "WORKER");
    } else {
      setRole("LANDING");
      localStorage.setItem("poshan_vaani_active_role", "LANDING");
    }
  }, []);

  // Update sync count when children data changes
  useEffect(() => {
    if (childrenData.length > 0) {
      setPendingSyncCount(getPendingSyncCount());
    }
  }, [childrenData]);

  // Handler: Language changes
  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    saveStoredLanguage(newLang);
  };

  // Handler: Offline status changes
  const handleOfflineChange = (offline: boolean) => {
    setIsOffline(offline);
    saveStoredOfflineMode(offline);
    showToast(
      offline 
        ? "Simulated Offline Mode enabled. Screenings will save to device storage."
        : "Online Mode restored. Synced status is now active.",
      "info"
    );
  };

  // Handler: Save measurements from wizard
  const handleSaveMeasurement = (childId: string, measurement: Measurement) => {
    const updated = addMeasurement(childId, measurement);
    setChildrenData(updated);
  };

  // Handler: Update follow-up status (Supervisor or Worker Details)
  const handleUpdateFollowUp = (childId: string, status: FollowUpStatus) => {
    const updated = updateChildFollowUp(childId, status);
    setChildrenData(updated);
    
    // Translate status label for toast
    let statusText = status.replace(/_/g, " ");
    if (language === "ta") {
      if (status === "SCHEDULED") statusText = "திட்டமிடப்பட்டுள்ளது";
      else if (status === "REFERRED_TO_PHC") statusText = "PHC-க்கு பரிந்துரைக்கப்பட்டது";
      else if (status === "REVIEWED") statusText = "மதிப்பிடப்பட்டது";
      else if (status === "PENDING") statusText = "நிலுவையில் உள்ளது";
    }

    showToast(
      language === "ta"
        ? `குழந்தையின் தொடர் நடவடிக்கை நிலை ${statusText}-க்கு மாற்றப்பட்டது!`
        : `Child follow-up status updated to ${statusText}!`,
      "success"
    );
  };

  // Handler: Sync offline records
  const handleSync = () => {
    const { updatedChildren, syncedCount } = syncPendingMeasurements();
    if (syncedCount > 0) {
      setChildrenData(updatedChildren);
      showToast(
        language === "ta"
          ? `வெற்றிகரமாக ${syncedCount} பதிவுகள் ஒத்திசைக்கப்பட்டன!`
          : `Successfully synchronized ${syncedCount} pending records!`,
        "success"
      );
    } else {
      showToast("No offline records found to synchronize.", "info");
    }
  };

  // Handler: Reset demo database
  const handleReset = () => {
    resetDemoData();
    setRole("LANDING");
    localStorage.setItem("poshan_vaani_active_role", "LANDING");
    
    // Reload children
    const freshData = loadChildren();
    setChildrenData(freshData);
    
    showToast(
      language === "ta" 
        ? "விளக்க தரவு வெற்றிகரமாக மீட்டமைக்கப்பட்டது!" 
        : "Demo data reset successfully!", 
      "success"
    );
  };

  // Helper: Role changer
  const handleRoleChange = (newRole: "WORKER" | "SUPERVISOR" | "LANDING") => {
    setRole(newRole);
    localStorage.setItem("poshan_vaani_active_role", newRole);
  };

  // Helper: Toast trigger
  const showToast = (message: string, type: "success" | "error" | "info") => {
    setToast({ message, type });
  };

  // Add child helper
  const handleAddChild = (newChild: Omit<Child, "measurements">) => {
    const freshChild: Child = {
      ...newChild,
      measurements: []
    };
    const updated = [freshChild, ...childrenData];
    saveChildren(updated);
    setChildrenData(updated);
    showToast(`Successfully registered child: ${newChild.name}!`, "success");
  };

  return (
    <HashRouter>
      <AppLayout
        language={language}
        setLanguage={handleLanguageChange}
        isOffline={isOffline}
        setIsOffline={handleOfflineChange}
        role={role}
        setRole={handleRoleChange}
        pendingSyncCount={pendingSyncCount}
        onSync={handleSync}
        onReset={handleReset}
      >
        <Routes>
          <Route 
            path="/" 
            element={
              <LandingPage 
                language={language} 
                setRole={handleRoleChange} 
                onNavigate={(path) => {
                  window.location.hash = path;
                }}
              />
            } 
          />
          <Route 
            path="/worker" 
            element={<WorkerDashboard childrenData={childrenData} language={language} />} 
          />
          <Route 
            path="/worker/children" 
            element={
              <ChildrenPage 
                childrenData={childrenData} 
                onAddChild={handleAddChild} 
                language={language} 
              />
            } 
          />
          <Route 
            path="/worker/record" 
            element={
              <MeasurementWizard 
                childrenData={childrenData} 
                activeWorker="Meena" 
                isOffline={isOffline} 
                onSaveMeasurement={handleSaveMeasurement} 
                language={language}
                onShowToast={showToast}
              />
            } 
          />
          <Route 
            path="/children/:childId" 
            element={
              <ChildDetailsPage 
                childrenData={childrenData} 
                onUpdateFollowUp={handleUpdateFollowUp} 
                language={language} 
              />
            } 
          />
          <Route 
            path="/supervisor" 
            element={
              <SupervisorDashboard 
                childrenData={childrenData} 
                onUpdateFollowUp={handleUpdateFollowUp} 
                language={language} 
              />
            } 
          />
          <Route 
            path="/how-it-works" 
            element={<HowItWorksPage language={language} />} 
          />
          <Route 
            path="/worker/more" 
            element={
              <MorePage 
                language={language} 
                setLanguage={handleLanguageChange} 
                role={role} 
                setRole={handleRoleChange} 
                onReset={handleReset} 
                onShowToast={showToast} 
              />
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>

      {/* Global Toast component */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </HashRouter>
  );
}

export default App;
