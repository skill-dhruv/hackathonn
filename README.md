# Medicine Reminder App with OCR Verification

A cross-platform React Native app built with Expo that helps users schedule medicine reminders, verify medicines using OCR, and track missed doses.

## Features

- **Medicine Scheduling**: Create schedules with daily/weekday times or interval-based (every N hours) reminders
- **Local Notifications**: Receive in-app notifications for scheduled medicine doses
- **OCR Verification**: Capture medicine photos and verify against your schedule using Ollama qwen3-vl
- **Missed Dose Tracking**: Automatically track missed doses (marked 1 hour after scheduled time)
- **Firebase Backend**: User authentication and cloud data storage

## Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Firebase project with Firestore enabled
- Ollama API key for OCR functionality

## Setup Instructions

### 1. Install Dependencies

```bash
cd app
npm install
```

### 2. Configure Firebase

The Firebase configuration is already set in `src/services/firebase.ts`. Ensure your Firebase project has:
- Firestore Database enabled
- Security rules configured (see below)

**Note:** Authentication has been removed - the app works without sign-in using a guest user.

### 3. Configure Ollama API

Set your Ollama API key as an environment variable:

**Option 1: Create `.env` file** (recommended for development)
```bash
EXPO_PUBLIC_OLLAMA_API_KEY=53b95c9d04fc**********b13ad5c4e52049a6.ZskpZW-*************
EXPO_PUBLIC_OLLAMA_API_URL=https://api.ollama.com/v1/chat/completions
```

**Option 2: Update `src/screens/OcrScreen.tsx`**
Replace the `OLLAMA_API_KEY` constant with your actual API key.

### 4. Firebase Security Rules

Set up Firestore security rules (allows guest user access):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      // Allow access for guest user (no authentication required)
      allow read, write: if userId == 'guest-user';
    }
  }
}
```

**Note:** Since authentication is removed, the app uses a guest user ID. For production, consider adding proper authentication or restricting access further.

### 5. Run the App

```bash
npm start
```

Then:
- Press `a` for Android
- Press `i` for iOS (requires macOS)
- Scan QR code with Expo Go app on your device

## Project Structure

```
app/
├── src/
│   ├── contexts/
│   │   └── AuthContext.tsx       # Firebase Auth context
│   ├── navigation/
│   │   └── RootNavigator.tsx     # Navigation setup
│   ├── screens/
│   │   ├── AuthScreen.tsx        # Login/Signup
│   │   ├── HomeScreen.tsx        # Main menu
│   │   ├── RemindersScreen.tsx   # Medicine schedule management
│   │   ├── OcrScreen.tsx         # OCR verification
│   │   ├── RecordScreen.tsx      # Missed doses list
│   │   └── DoseConfirmationScreen.tsx  # Confirm taken/missed
│   └── services/
│       ├── firebase.ts           # Firebase initialization
│       ├── medicines.ts         # Medicine CRUD operations
│       ├── scheduler.ts         # Notification scheduling
│       ├── doseEvents.ts        # Dose event logging
│       └── ollamaOcr.ts         # OCR with Ollama API
├── App.tsx                       # Root component
└── package.json
```

## Usage

### Creating a Medicine Schedule

1. Navigate to **Reminders** screen
2. Tap **Add medicine**
3. Enter medicine name and dosage
4. Choose schedule type:
   - **Daily/weekdays**: Set specific times (e.g., "08:00, 20:00")
   - **Every N hours**: Set interval (e.g., "6" for every 6 hours)
5. Save

### OCR Verification

1. Navigate to **OCR** screen
2. Tap **Take Photo** or **Choose from Gallery**
3. Select/capture medicine photo
4. Tap **Verify Medicine**
5. App will:
   - Extract medicine name using Ollama OCR
   - Compare with your scheduled medicines
   - If match found: Automatically mark as taken
   - If no match: Show "Wrong medicine" error

### Viewing Missed Doses

1. Navigate to **Record** screen
2. View all missed doses with dates and times
3. Pull down to refresh

## Notification Behavior

- Notifications are scheduled for the next 7 days when you create/update a medicine
- Tapping a notification opens the dose confirmation screen
- Missed doses are automatically logged 1 hour after scheduled time
- Notifications require permission on first launch

## Environment Variables

Create a `.env` file in the `app` directory:

```
EXPO_PUBLIC_OLLAMA_API_KEY=your_ollama_api_key
EXPO_PUBLIC_OLLAMA_API_URL=https://api.ollama.com/v1/chat/completions
```

## Troubleshooting

### Notifications not working
- Ensure notification permissions are granted
- Check device notification settings
- For iOS: Notifications may require a physical device

### OCR not working
- Verify Ollama API key is set correctly
- Check network connection
- Ensure image is clear and contains readable text

### Firebase errors
- Verify Firebase config in `src/services/firebase.ts`
- Check Firestore security rules
- Ensure Authentication is enabled in Firebase Console

## Building for Production

```bash
# Android
npx expo build:android

# iOS (requires macOS)
npx expo build:ios
```

Or use EAS Build:
```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

## License

MIT
