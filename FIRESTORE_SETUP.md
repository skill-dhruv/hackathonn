# Firestore Setup Guide

## Connection Error Troubleshooting

If you see the error: "Could not reach Cloud Firestore backend", follow these steps:

### 1. Check Firestore Security Rules

Go to Firebase Console → Firestore Database → Rules and update to:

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

**Important:** Click "Publish" after updating the rules.

### 2. Verify Firestore is Enabled

1. Go to Firebase Console → Firestore Database
2. If you see "Get Started", click it to enable Firestore
3. Choose "Start in test mode" (we'll update rules in step 1)
4. Select a location for your database

### 3. Check Network Connection

- Ensure your device/emulator has internet access
- Try accessing other websites/apps to verify connectivity
- Firestore requires an active internet connection

### 4. Verify Firebase Configuration

Check that `src/services/firebase.ts` has the correct:
- `apiKey`
- `projectId`
- `authDomain`

### 5. Test Connection

After updating security rules, restart the app. The connection error should resolve.

## Offline Mode

Firestore automatically works in offline mode:
- Data is cached locally
- Changes sync when connection is restored
- App continues to work without internet (reads from cache)

## Still Having Issues?

1. Check Firebase Console for any service outages
2. Verify your Firebase project is active
3. Check that billing is enabled (if required for your region)
4. Review Firebase Console logs for detailed error messages
