import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lab2market.audiolibrary',
  appName: 'LAB2Market Audio Library',
  webDir: 'dist',
  server: {
    cleartext: true
  },
  plugins: {
    CapacitorHttp: {
      enabled: true
    },
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: "#1a1a2e",
      androidSplashResourceName: "splash",
      androidScaleType: "CENTER_CROP",
      showSpinner: true,
      spinnerStyle: "large"
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#1a1a2e'
    },
    App: {
      appendUserAgent: "LAB2MarketAudioLibrary/1.0.0"
    }
  }
};

export default config;
