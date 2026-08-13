# 🌾 Kisaanu Nexus — Farm Management & Worker Tracking Mobile App

[![React Native](https://img.shields.io/badge/React_Native-0.72.6-61DAFB?logo=react&logoColor=white)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Target Platform](https://img.shields.io/badge/Target-Android_&_iOS_Physical_Devices-black?logo=android&logoColor=white)](https://developer.android.com/)
[![Bilingual](https://img.shields.io/badge/i18n-English_%7C_हिन्दी-1E5E2F)](https://github.com/Mswayam/kissanu_app)

**Kisaanu Nexus** is a production-grade, bilingual mobile application built with **React Native (CLI)** and **TypeScript**, specifically designed for agricultural farm management, worker task tracking, voice statement recording, crop disease verification, and manager dashboard logs.

---

## 👥 Multi-Role User Workflows

The application supports **3 distinct roles**, each with their own specialized dashboards and navigation:
1. **👨‍🌾 Farmer (किसान)**: Attendance check-in/out, viewing daily tasks, recording task voice/photo proofs, input resource logging, and profile management.
2. **📷 Photo Agent (फोटो एजेंट)**: High-resolution crop scouting, detailed field observations (crop, zone, issue type, severity level), AI leaf blight diagnostics (85% confidence gauge), and reporting.
3. **💼 Manager / Admin (प्रबंधक)**: Total tasks overview, worker allocation list, task proof review (photo/audio approval), real-time alerts log, progress reports/analytics, and admin permissions settings.

---

## 📸 33 Complete Mobile Screens

Dynamic language switching between **English** and **Hindi (हिन्दी)** is supported across all 33 screens:

### Core Setup & Auth Flow (1-4)
1. `WelcomeLanguageScreen` — Language selection & Stacked role selector (Farmer, Photo Agent, Manager).
2. `MobileLoginScreen` — 10-digit mobile authentication with country code.
3. `OtpVerificationScreen` — 6-box PIN entry with resend timer.
4. `PermissionsScreen` — Location, Camera, and Microphone grant dialogs.

### Farmer Role Flow (5-21)
5. `DashboardHomeScreen` — Overview metrics, assigned tasks counter, attendance check-in indicator, and quick actions.
6. `TodaysTasksScreen` — Active vs Completed task tabs with metadata tags.
7. `TaskDetailsScreen` — Instructions, voice guidance audio preview, and proof requirements.
8. `TaskInProgressScreen` — Timer tracker, text notes, and completion triggers.
9. `CompleteTaskScreen` — Verification confirmation.
10. `PhotoProofScreen` — Viewfinder simulator with frame overlays.
11. `VoiceProofScreen` — Audio statement recorder & attachment checklist.
12. `VoiceNoteOptionalScreen` — Real-time waveform audio visualizer & timer.
13. `SubmitProofScreen` — Summary of attached photo + voice proof items.
14. `SubmissionSuccessScreen` — Success verification badge.
15. `AttendanceCheckInScreen` — GPS location map card & swipe-to-check-in.
16. `AttendanceCheckOutScreen` — Daily work hours counter & check-out verification.
17. `VoiceActivityLogScreen` — Audio log transcripts & playback controllers.
18. `InputLogScreen` — Plot resource tracking (Fertilizers, Water, Seeds, Fuel, Pesticides).
19. `NotificationsOfflineScreen` — Offline data sync status & notifications center.
20. `FarmerProfileScreen` — Farmer user details, farm location, crop, and sign-out.
21. `NewRegistrationScreen` — Onboarding registration form for new workers.

### Photo Agent Role Flow (22-27)
22. `PhotoAgentDashboardScreen` — Task counts and capture quick action button.
23. `NewPhotoCaptureScreen` — Crop field mock preview and thumbnail history list.
24. `AddObservationScreen` — Observations form (Crop type, Zone/Area, Issue, Severity, and Comment input).
25. `UploadSyncScreen` — Progress loading bar simulating database upload.
26. `AiAnalysisResultScreen` — AI Leaf Blight diagnosis, 85% confidence score, and medicine recommendations.
27. `SubmitToManagerScreen` — Success confirmation badge of report submission.

### Manager / Admin Role Flow (28-33)
28. `ManagerDashboardScreen` — Dashboard showing total/completed/pending tasks counts, active workers count, and alerts.
29. `TaskManagementScreen` — Manager worker task list with status tabs (All, Active, Completed).
30. `TaskProofReviewScreen` — Proof review screen showing worker photos, audio wave preview, GPS maps, and Approve/Reject buttons.
31. `AlertsScreen` — Real-time alerts log displaying delay warnings, crop pests, and weather anomalies.
32. `ReportsAnalyticsScreen` — Task progress pie charts and weekly health trend bars.
33. `AdminSettingsScreen` — Settings panel (Employee Management, Permissions, Farm & Fields, App Language) and Sign Out button.

---

## 🛠️ Technology Stack

- **Framework**: React Native CLI 0.72.6 (Bare React Native — No Expo)
- **Language**: TypeScript 5.0 (Strict mode enabled)
- **i18n Localization**: Context API-based Bilingual Provider (`LanguageContext.tsx`)
- **Visual Aesthetic**: Tailored agricultural dark green theme palette (`#1E5E2F`, `#2E7D32`, `#E8F5E9`, `#00BFA5`) with premium shadows, border badges, and clean spacing.

---

## 📂 Project Structure

```
kissanu_app/
├── App.tsx                        # Root app entry, navigator & state providers
├── index.js                       # AppRegistry entry point
├── package.json                   # Project dependencies & scripts
├── tsconfig.json                  # Strict TypeScript configuration
├── babel.config.js                # Babel configuration (reset transformer cache)
├── metro.config.js                # Metro bundler config
└── src/
    ├── components/                # Shared UI Components
    │   ├── Header.tsx             # Brand header with language switcher & profile avatar
    │   ├── BottomNavBar.tsx       # Dynamic bottom navbar (routes mapped by user role)
    │   ├── OtpInput.tsx           # 6-digit verification code input
    │   ├── SwipeCheckInButton.tsx # Swipe-to-check-in button
    │   ├── LanguageToggle.tsx     # Dynamic switcher pill
    │   └── Icons.tsx              # Vector & standard UI icons
    ├── context/
    │   └── LanguageContext.tsx    # Localization Context Provider
    ├── i18n/
    │   └── translations.ts        # English & Hindi translation dictionaries
    └── screens/                   # 33 Application Screen Components
```

---

## 🚀 Installation & Setup Guide

### 1. Prerequisites
Ensure you have the following installed:
- **Node.js** (v16.0.0 or higher)
- **npm** or **yarn**
- **Android Studio** (for Android SDK, platform-tools, and emulator)
- **CocoaPods** (for iOS dependencies, macOS only)

### 2. Install Project Dependencies
```bash
npm install
```

### 3. Setup Port Forwarding (for physical devices)
To access the Metro bundler server from your connected phone:
```bash
adb reverse tcp:8081 tcp:8081
```

---

## ⚡ Running the Application

### Running on Android Device / Emulator
Ensure your phone has **USB Debugging** enabled in Developer Options, then run:
```bash
npm run android
```

### Running on iOS Simulator (macOS)
```bash
cd ios && pod install && cd ..
npx react-native run-ios
```

---

## 📤 Publishing Changes to GitHub

To commit all modifications and push them to your repository (`https://github.com/Mswayam/kissanu_app.git`), run the following commands:

```bash
# Add all new screens and modifications
git add .

# Create a commit
git commit -m "feat: implement 12 new screens for Photo Agent and Manager flows"

# Push to the remote origin
git push origin main
```