# Deployment Guide

## Prerequisites

1. **Expo Account**: Create a free account at https://expo.dev
2. **EAS CLI**: Already installed ✅

## Deployment Steps

### 1. Login to Expo

```bash
cd app
eas login
```

Enter your Expo account credentials when prompted.

### 2. Configure Build

The `eas.json` file is already configured with three build profiles:
- **development**: For development builds
- **preview**: For testing (APK for Android)
- **production**: For app store releases

### 3. Build for Android (APK - for testing)

```bash
eas build --platform android --profile preview
```

This will:
- Create an APK file you can install directly on Android devices
- Build in the cloud (takes ~15-20 minutes)
- Provide a download link when complete

### 4. Build for Android (AAB - for Play Store)

```bash
eas build --platform android --profile production
```

This creates an AAB (Android App Bundle) for Google Play Store submission.

### 5. Build for iOS (requires Apple Developer account)

```bash
eas build --platform ios --profile production
```

**Note**: iOS builds require:
- Apple Developer account ($99/year)
- Configured in Apple Developer portal

### 6. Submit to App Stores

After building, submit to stores:

**Google Play Store:**
```bash
eas submit --platform android
```

**Apple App Store:**
```bash
eas submit --platform ios
```

## Quick Start (Android APK for testing)

1. Login: `eas login`
2. Build: `eas build --platform android --profile preview`
3. Wait for build to complete
4. Download and install APK on your Android device

## Environment Variables

If you need to set environment variables for builds, create `.env` file:

```
EXPO_PUBLIC_OLLAMA_API_KEY=your_key_here
EXPO_PUBLIC_OLLAMA_API_URL=https://api.ollama.com/v1/chat/completions
```

Then update `eas.json` to include:

```json
{
  "build": {
    "production": {
      "env": {
        "EXPO_PUBLIC_OLLAMA_API_KEY": "your_key_here"
      }
    }
  }
}
```

## Local Development Build

For testing with native features:

```bash
eas build --profile development --platform android
```

Then install the development client and run:
```bash
npm start
```

## Troubleshooting

- **Build fails**: Check error logs in EAS dashboard
- **Missing permissions**: Verify `app.json` has all required permissions
- **API keys**: Ensure environment variables are set correctly
