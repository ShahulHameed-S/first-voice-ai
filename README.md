# Poshan Sahayak
> **Speak. Confirm. Protect.**
> *A voice-first child nutrition screening and follow-up assistant for Anganwadi workers.*

Poshan Sahayak is a mobile-first, voice-assisted malnutrition screening and management field tool designed to empower Anganwadi workers in rural India. It simplifies the entry of key child parameters (weight, height, and age) and MUAC (Mid-Upper Arm Circumference) color ribbon overlaps, generating immediate screening support alerts for moderate or severe nutrition risks and updating supervisor tracking lists immediately.

---

## ⚠️ Medical & Ethical Disclaimer

**Poshan Sahayak is a hackathon demonstration prototype and NOT a clinical diagnostic tool.**

* This application is for preliminary nutrition screening support and record management. It does not replace clinical evaluation or diagnosis by a qualified healthcare professional.
* The rules used in the screening engine are simplified demonstration logic (weight-for-age thresholds) and **must be replaced** with validated World Health Organization (WHO) and Indian Council of Medical Research (ICMR) Growth Reference tables (Z-score calculations) before any real-world pilot or deployment.
* All records, child identities, and measurements presented in the app are fictional demonstration data.

---

## 1. Problem Solved & Target Users

Anganwadi workers under the Integrated Child Development Services (ICDS) program manage dozens of children, conducting routine home visits and logging height, weight, and MUAC measurements.

* **The Challenge:** Processing paper registries manually leads to delays in identifying children at risk of Moderate Acute Malnutrition (MAM) or Severe Acute Malnutrition (SAM).
* **The Solution:** Poshan Sahayak offers a hand-held, one-handed mobile tool. The worker speaks the parameters and the system parses the text in real-time to pre-fill stepper selectors. By combining weight-for-age indicators with MUAC color codes locally, it immediately flags high-risk children for supervisor follow-up.
* **Target Users:** 
  1. **Anganwadi Workers:** Register children, perform screenings, manage follow-up completions, and check sync counts.
  2. **Supervisors & PHC (Primary Health Centre) Staff:** Monitor risk queues, schedule follow-ups, and log PHC clinics referrals.

---

## 2. Core Workflow & Features

1. **Voice-Assisted Entry:** Speak a natural phrase like *"Ravi, 3 years old, weight 11 kilograms, height 82 centimetres"*. The local speech recognition (or simulated fallback) parses details into weight, height, and age parameters.
2. **"Did you mean?" Choices:** If a name matches multiple children, choice chips let you pick the right child.
3. **Stepper Controls:** Increase or decrease numeric parameters using `[-] value [+]` steppers without launching the mobile keyboard.
4. **MUAC Band Confirmation:** Confirm the ribbon zone showing on the child's arm tape (Green, Yellow, or Red) using large, accessible vertically stacked cards.
5. **Triage Assessment & Sync:** A rules engine evaluates inputs, updating results immediately. Works entirely offline, saving records locally with a "Queued" sync state.
6. **Supervisor Triage View:** Supervisors track flagged severe/moderate/recheck cases across centers, schedule follow-ups, or refer children to the nearest PHC.
7. **Tamil Language Support:** Seamlessly toggle the entire core interface between English and Tamil (தமிழ்) with one tap.

---

## 3. Technology Stack

* **Framework:** React 19 (TypeScript)
* **Build System:** Vite 8
* **Styling:** Tailwind CSS v4 (Mobile-first, responsive layouts)
* **Icons:** Lucide React
* **Charts:** Recharts (Dynamic Weight Progress curves)
* **Data Layer:** Browser LocalStorage (Local-first persistence)
* **Speech Engine:** Web Speech API (SpeechRecognition) with mock sentence parser

---

## 4. Installation & Local Development

Ensure you have **Node.js (v18+)** installed.

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will start running, usually at `http://localhost:5173`. Open this URL in your web browser.

---

## 5. Hackathon Redesign Demo Script

Use the built-in **Demo Guide** button in the header of the app to execute this end-to-end flow:

1. **Role Select:** Click **Continue as Anganwadi Worker** on the home page.
2. **Screening Action:** Click the large floating green **Record Visit** microphone button.
3. **Choose Child:** Select **Ravi Kumar** from the children directory.
4. **Voice Parse:** Tap **Use Demo Voice** to simulate voice entry. The transcript parses: Ravi, age 36M, weight 11.0 kg, and height 82 cm.
5. **Form Stepper:** Adjust the weight using the stepper controls `[-] weight [+]` and click **Confirm & Continue**.
6. **MUAC Card:** Select the **Yellow — Moderate Risk** option, note the recorded timestamp, and click **View Screening Result**.
7. **Screening Result:** View the combined result summary (**Moderate Risk** banner at the top) and click **Save Visit**.
8. **Supervisor Handshake:** Go to the **More** tab at the bottom, select **Switch Role**, and click **Continue as Supervisor**.
9. **Review Alert:** Observe that **Ravi Kumar** is immediately flagged at the top of the urgent triage list.
10. **Follow-up Action:** Select **Refer to PHC** from the dropdown, and click confirm in the pop-up modal.
11. **Offline Simulation:** Return to worker mode. Go to More, enable **Offline**. Record another visit. Notice that the record saves successfully with a "Queued" status.
12. **Synchronize:** Switch the toggle back to **Online**, and click **Sync Pending Records** in the header to push the data.
