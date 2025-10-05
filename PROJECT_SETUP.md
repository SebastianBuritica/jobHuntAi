# Job Hunt Assistant - Project Setup

## 📱 Project Overview

A React Native mobile application to streamline your job search process through CV optimization, job-CV matching, and application tracking.

## 🎯 Core Features (Phase 1 - MVP)

1. **CV Parser & Storage**
   - Upload and parse resume/CV
   - Extract skills, experience, and keywords

2. **Job Description Analyzer**
   - Manual job description input
   - Extract required skills and qualifications

3. **CV-Job Matcher**
   - Compare CV against job requirements
   - Identify skill gaps and strengths
   - Provide match percentage

4. **Application Tracker**
   - Track application status (Applied → Interview → Offer)
   - Store job details and notes
   - Timeline view of applications

5. **AI-Powered Suggestions**
   - Recommend CV improvements per job
   - Highlight which skills to emphasize
   - Interview prep tips

## 🛠 Tech Stack

### Framework & Platform
- **React Native** (Expo SDK 54) - Cross-platform mobile development
- **TypeScript** - Type safety and better DX
- **Expo** - Simplified build and deployment

### Navigation
- **@react-navigation/native** - Navigation infrastructure
- **@react-navigation/bottom-tabs** - Bottom tab navigation
- **@react-navigation/native-stack** - Stack navigation
- **react-native-screens** - Native navigation primitives
- **react-native-safe-area-context** - Safe area handling

### Storage & File Handling
- **@react-native-async-storage/async-storage** - Local data persistence
- **expo-document-picker** - CV/document upload
- **expo-file-system** - File operations

### Planned Integrations
- **OpenAI API** (or similar) - AI-powered CV analysis and suggestions
- **Firebase/Supabase** - Backend & authentication (future)

## 📁 Project Structure

```
job-hunt-assistant/
├── src/
│   ├── screens/          # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── CVScreen.tsx
│   │   ├── JobsScreen.tsx
│   │   ├── TrackerScreen.tsx
│   │   └── AnalysisScreen.tsx
│   ├── components/       # Reusable UI components
│   │   ├── CVUploader.tsx
│   │   ├── JobCard.tsx
│   │   ├── MatchScore.tsx
│   │   └── ApplicationCard.tsx
│   ├── services/         # Business logic & API calls
│   │   ├── cvParser.ts
│   │   ├── jobMatcher.ts
│   │   ├── aiService.ts
│   │   └── storage.ts
│   ├── utils/            # Helper functions
│   │   ├── textAnalysis.ts
│   │   ├── dateHelpers.ts
│   │   └── validators.ts
│   ├── types/            # TypeScript type definitions
│   │   ├── cv.types.ts
│   │   ├── job.types.ts
│   │   └── application.types.ts
│   └── navigation/       # Navigation configuration
│       └── AppNavigator.tsx
├── assets/               # Images, fonts, icons
├── App.tsx              # Root component
└── app.json             # Expo configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Expo Go app (for testing on physical device)

### Installation

```bash
# Navigate to project directory
cd job-hunt-assistant

# Install dependencies (already done)
npm install

# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web
npm run web
```

### Development Workflow

1. **Start Expo Dev Server**: `npm start`
2. **Scan QR code** with Expo Go app (iOS/Android)
3. **Enable hot reload** for instant updates

## 📋 Development Phases

### Phase 1: Core MVP (Current)
- [ ] Set up project structure ✅
- [ ] Create navigation flow
- [ ] Build CV upload & parser
- [ ] Implement job description input
- [ ] Create matching algorithm
- [ ] Build application tracker UI
- [ ] Add local storage

### Phase 2: AI Enhancement
- [ ] Integrate OpenAI API
- [ ] CV optimization suggestions
- [ ] Job description analysis
- [ ] Interview prep recommendations

### Phase 3: Polish & Testing
- [ ] UI/UX improvements
- [ ] Error handling
- [ ] Data validation
- [ ] User testing with friends

### Phase 4: Commercialization (Optional)
- [ ] Backend integration
- [ ] User authentication
- [ ] Chrome extension version
- [ ] Freemium model implementation

## 🎨 Design Principles

- **Simple & Clean**: Focus on functionality over fancy UI initially
- **Mobile-First**: Optimized for on-the-go job hunting
- **Privacy-Focused**: All data stored locally (Phase 1)
- **Legal & Ethical**: No automated scraping or applying

## 🔐 Privacy & Security

- **Phase 1**: All data stored locally on device
- **No web scraping**: Users manually input job descriptions
- **No auto-apply**: Users maintain control over applications
- **Future**: Optional cloud sync with encryption

## 📝 Key TypeScript Types (Planned)

```typescript
// CV Structure
interface CV {
  id: string;
  name: string;
  uploadDate: Date;
  parsedData: {
    personalInfo: PersonalInfo;
    skills: string[];
    experience: Experience[];
    education: Education[];
  };
}

// Job Structure
interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  requirements: string[];
  addedDate: Date;
}

// Application Tracker
interface Application {
  id: string;
  jobId: string;
  status: 'applied' | 'interview' | 'offer' | 'rejected';
  appliedDate: Date;
  notes: string;
}

// Match Analysis
interface MatchResult {
  score: number; // 0-100
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
}
```

## 🤝 Next Steps

1. Create navigation structure with bottom tabs
2. Build CV upload screen with document picker
3. Implement basic CV parser (text extraction)
4. Create job input form
5. Build simple keyword matching algorithm
6. Design application tracker Kanban board

## 📚 Resources

- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Docs](https://reactnative.dev/)

---

**Project Created**: October 3, 2025
**Current Phase**: Phase 1 - MVP Development
**Status**: Initial Setup Complete ✅
