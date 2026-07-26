import { Child, Measurement, FollowUpStatus, SyncStatus } from "../types";
import { SAMPLE_CHILDREN } from "../data/sampleData";

const STORAGE_VERSION_KEY = "poshan_vaani_version";
const CHILDREN_KEY = "poshan_vaani_children";
const LANGUAGE_KEY = "poshan_vaani_language";
const OFFLINE_KEY = "poshan_vaani_offline";

const CURRENT_VERSION = "1.0.0";

/**
 * Initializes and retrieves children list from localStorage.
 * If data doesn't exist or version mismatches, loads SAMPLE_CHILDREN.
 */
export function loadChildren(): Child[] {
  const version = localStorage.getItem(STORAGE_VERSION_KEY);
  const storedChildren = localStorage.getItem(CHILDREN_KEY);

  if (version !== CURRENT_VERSION || !storedChildren) {
    // Initialize with sample data
    localStorage.setItem(STORAGE_VERSION_KEY, CURRENT_VERSION);
    localStorage.setItem(CHILDREN_KEY, JSON.stringify(SAMPLE_CHILDREN));
    return SAMPLE_CHILDREN;
  }

  try {
    return JSON.parse(storedChildren);
  } catch (error) {
    console.error("Error parsing children from localStorage, resetting data", error);
    localStorage.setItem(CHILDREN_KEY, JSON.stringify(SAMPLE_CHILDREN));
    return SAMPLE_CHILDREN;
  }
}

/**
 * Saves children list to localStorage.
 */
export function saveChildren(children: Child[]): void {
  localStorage.setItem(CHILDREN_KEY, JSON.stringify(children));
}

/**
 * Adds a new measurement to a specific child, updates the child's status,
 * and persists the updated children list.
 */
export function addMeasurement(childId: string, measurement: Measurement): Child[] {
  const children = loadChildren();
  const childIndex = children.findIndex((c) => c.id === childId);

  if (childIndex === -1) {
    console.error(`Child with ID ${childId} not found`);
    return children;
  }

  const child = children[childIndex];
  
  // Create updated measurements array
  const updatedMeasurements = [...child.measurements, measurement];
  
  // Update child profile
  const updatedChild: Child = {
    ...child,
    currentStatus: measurement.combinedResult,
    // Set follow-up status depending on result:
    // If NORMAL, follow-up NOT_REQUIRED, else if MAM or SAM, or NEEDS_RECHECK, set to PENDING
    followUpStatus: measurement.combinedResult === "NORMAL" ? "NOT_REQUIRED" : "PENDING",
    measurements: updatedMeasurements
  };

  children[childIndex] = updatedChild;
  saveChildren(children);
  return children;
}

/**
 * Updates follow-up status for a child.
 */
export function updateChildFollowUp(childId: string, followUpStatus: FollowUpStatus): Child[] {
  const children = loadChildren();
  const childIndex = children.findIndex((c) => c.id === childId);

  if (childIndex === -1) {
    console.error(`Child with ID ${childId} not found`);
    return children;
  }

  children[childIndex] = {
    ...children[childIndex],
    followUpStatus
  };

  saveChildren(children);
  return children;
}

/**
 * Syncs all pending offline measurements.
 * Changes 'PENDING_SYNC' to 'SYNCED' for all measurements across all children.
 * Returns the number of synced records.
 */
export function syncPendingMeasurements(): { updatedChildren: Child[]; syncedCount: number } {
  const children = loadChildren();
  let syncedCount = 0;

  const updatedChildren = children.map((child) => {
    let childUpdated = false;
    const updatedMeasurements = child.measurements.map((m) => {
      if (m.syncStatus === "PENDING_SYNC") {
        syncedCount++;
        childUpdated = true;
        return { ...m, syncStatus: "SYNCED" as SyncStatus };
      }
      return m;
    });

    if (childUpdated) {
      return { ...child, measurements: updatedMeasurements };
    }
    return child;
  });

  if (syncedCount > 0) {
    saveChildren(updatedChildren);
  }

  return { updatedChildren, syncedCount };
}

/**
 * Gets the count of pending measurements.
 */
export function getPendingSyncCount(): number {
  const children = loadChildren();
  let count = 0;
  children.forEach((child) => {
    child.measurements.forEach((m) => {
      if (m.syncStatus === "PENDING_SYNC") {
        count++;
      }
    });
  });
  return count;
}

/**
 * Resets the demo data to its initial sample state.
 */
export function resetDemoData(): void {
  localStorage.setItem(STORAGE_VERSION_KEY, CURRENT_VERSION);
  localStorage.setItem(CHILDREN_KEY, JSON.stringify(SAMPLE_CHILDREN));
  localStorage.removeItem(OFFLINE_KEY); // Default to online
  // Note: we can keep or reset language, let's keep it or default to English
}

/**
 * Saves and loads active language preference.
 */
export function getStoredLanguage(): "en" | "ta" {
  const lang = localStorage.getItem(LANGUAGE_KEY);
  return lang === "ta" ? "ta" : "en";
}

export function saveStoredLanguage(lang: "en" | "ta"): void {
  localStorage.setItem(LANGUAGE_KEY, lang);
}

/**
 * Saves and loads offline simulator setting.
 */
export function getStoredOfflineMode(): boolean {
  return localStorage.getItem(OFFLINE_KEY) === "true";
}

export function saveStoredOfflineMode(isOffline: boolean): void {
  localStorage.setItem(OFFLINE_KEY, String(isOffline));
}
