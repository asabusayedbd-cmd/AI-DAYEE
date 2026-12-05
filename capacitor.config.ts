import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.aidaee.scholar',
  appName: "The AI Da'ee",
  webDir: 'dist',
  android: {
    allowMixedContent: true,
    backgroundColor: '#FBF9F5',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
