import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.spilx.deltaert',
  appName: 'Spilx Delta ERT',
  webDir: 'www',
  android: {
    allowMixedContent: true,
    backgroundColor: '#05070c'
  }
};

export default config;