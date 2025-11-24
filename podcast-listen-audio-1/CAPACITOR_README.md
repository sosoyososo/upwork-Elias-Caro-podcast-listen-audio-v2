# Capacitor iOS & Android Setup

This document provides instructions for building and running the LAB2Market Audio Library app on iOS and Android devices using Capacitor.

## Prerequisites

### General
- Node.js 16+ and npm
- Xcode (for iOS builds) - requires macOS
- Android Studio (for Android builds)

### iOS Development
- Xcode 14+
- iOS 13.0+ deployment target
- CocoaPods (usually pre-installed with Xcode)

### Android Development
- Android Studio
- Android SDK (API level 22+)
- Java Development Kit 11 or higher

## Quick Start

### Build the Web Assets
```bash
npm run build
```

### Sync Web Assets to Native Projects
```bash
npm run cap:sync
```

### Run on iOS Device/Simulator
```bash
# Open in Xcode (requires macOS and Xcode)
npm run cap:ios

# Or run directly on a connected device or simulator
npm run cap:run:ios
```

### Run on Android Device/Emulator
```bash
# Open in Android Studio
npm run cap:android

# Or run directly on a connected device or emulator
npm run cap:run:android
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run cap:build` | Build the web app and sync to native projects |
| `npm run cap:android` | Build and open Android Studio |
| `npm run cap:ios` | Build and open Xcode (macOS only) |
| `npm run cap:sync` | Sync web assets to native projects |
| `npm run cap:run:android` | Build and run on Android device/emulator |
| `npm run cap:run:ios` | Build and run on iOS device/simulator (macOS only) |

## Development Workflow

### Standard Development (Web)
1. Make changes to the React/web code
2. Test in browser: `npm run dev`
3. When ready to test on mobile:
   - Build: `npm run cap:build`
   - Run on device: `npm run cap:run:android` or `npm run cap:run:ios`

### Native Code Changes
If you need to modify native code (Android/iOS):
1. Build and sync: `npm run cap:build`
2. Open the native project: `npm run cap:android` or `npm run cap:ios`
3. Make changes in Android Studio or Xcode
4. Build from the native IDE

**Note**: Always run `npm run cap:sync` after modifying web files to update the native projects.

## Configuration

### App Metadata
Located in `capacitor.config.ts`:
- **appId**: `com.lab2market.audiolibrary`
- **appName**: `LAB2Market Audio Library`
- **webDir**: `dist`

### Key Features Configured
- **HTTP Plugin**: Enabled for Supabase communication
- **Splash Screen**: Custom branding with 3-second duration
- **Status Bar**: Light style with dark background
- **User Agent**: Custom identifier for analytics

## Platform-Specific Notes

### iOS
- The iOS project is located in the `ios/` directory
- Requires Xcode on macOS
- Deployment target: iOS 13.0+
- Tested on iPhone and iPad

### Android
- The Android project is in the `android/` directory
- Requires Android Studio
- Minimum SDK: API level 22 (Android 5.1)
- Tested on Android phones and tablets

## Building for Production

### iOS
1. Open Xcode: `npm run cap:ios`
2. Select "Any iOS Device" or your device
3. Product → Archive
4. Upload to App Store Connect via Xcode Organizer

### Android
1. Open Android Studio: `npm run cap:android`
2. Build → Generate Signed Bundle/APK
3. Choose APK for direct distribution or AAB for Play Store
4. Follow Android Studio's signing wizard

## Troubleshooting

### Build Fails
- Ensure Node.js version is 16 or higher
- Delete `node_modules` and run `npm install`
- Run `npm run cap:sync` again

### iOS Issues
- Clean build folder in Xcode: Product → Clean Build Folder
- Delete derived data: Xcode → Preferences → Locations → Derived Data
- Ensure latest iOS deployment target is selected

### Android Issues
- Clean project in Android Studio: Build → Clean Project
- Ensure ANDROID_HOME and JAVA_HOME environment variables are set
- Update Android SDK if needed

### HTTP/HTTPS Issues
- The `CapacitorHttp` plugin is enabled for Supabase
- If you see network errors, check your Supabase URL and API keys
- Cleartext traffic is allowed in the config

## Audio Playback on Mobile

The audio player should work on mobile with the following considerations:
- HTML5 audio is supported on both iOS and Android
- Volume controls work with device volume
- Background playback may require native plugins for full functionality
- Test on physical devices for best results

## Additional Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [iOS Development Guide](https://capacitorjs.com/docs/ios)
- [Android Development Guide](https://capacitorjs.com/docs/android)
- [Supabase with Capacitor](https://supabase.com/docs/guides/getting-started/quickstarts/capacitor)

## Support

For issues related to:
- **Capacitor**: Visit [Capacitor GitHub](https://github.com/capacitor/capacitor)
- **iOS**: Visit [Apple Developer Documentation](https://developer.apple.com/documentation/)
- **Android**: Visit [Android Developer Documentation](https://developer.android.com/docs)
