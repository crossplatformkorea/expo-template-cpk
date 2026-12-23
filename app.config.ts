import type {ConfigContext, ExpoConfig} from 'expo/config';
import dotenv from 'dotenv';
import {expand} from 'dotenv-expand';
import path from 'path';

import {version} from './package.json';

dotenv.config({quiet: true});

// https://github.com/expo/expo/issues/23727#issuecomment-1651609858
if (process.env.STAGE) {
  expand(
    dotenv.config({
      path: path.join(
        __dirname,
        ['./.env', process.env.STAGE].filter(Boolean).join('.'),
      ),
      override: true,
      quiet: true,
    }),
  );
}

const DEEP_LINK_URL = '[firebaseAppId].web.app';

const buildNumber = 1;

export default ({config}: ConfigContext): ExpoConfig => ({
  ...config,
  // From app.json, where create-expo-app writes the name you chose
  name: config.name ?? 'myapp',
  scheme: 'myapp',
  slug: config.slug ?? 'myapp-slug',
  platforms: ['ios', 'android', 'web'],
  version,
  orientation: 'default',
  icon: './assets/icon.png',
  // Localized native strings, such as the text of permission dialogs
  locales: {
    ko: './assets/locales/ko.json',
    en: './assets/locales/en.json',
  },
  plugins: [
    '@react-native-community/datetimepicker',
    'expo-web-browser',
    'expo-router',
    'expo-status-bar',
    'expo-tracking-transparency',
    'expo-localization',
    'expo-image',
    'expo-sharing',
    [
      'expo-font',
      {
        fonts: [
          'node_modules/cpk-ui/components/uis/Icon/cpk.ttf',
          'node_modules/cpk-ui/fonts/pretendard/Pretendard-Bold.otf',
          'node_modules/cpk-ui/fonts/pretendard/Pretendard-Regular.otf',
          'node_modules/cpk-ui/fonts/pretendard/Pretendard-Thin.otf',
        ],
      },
    ],
    [
      'expo-splash-screen',
      // https://github.com/expo/expo/issues/32515#issuecomment-2533398853
      {
        image: './assets/icon.png',
        backgroundColor: '#EFEFEF',
        dark: {backgroundColor: '#232323'},
        imageWidth: 200,
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    ROOT_URL: process.env.ROOT_URL,
    expoProjectId: process.env.expoProjectId,
    firebaseWebApiKey: process.env.firebaseWebApiKey,
    // eas: {projectId: ''},
  },
  updates: {
    fallbackToCacheTimeout: 0,
    // requestHeaders: {'expo-channel-name': 'production'},
    // url: '',
  },
  userInterfaceStyle: 'automatic',
  ios: {
    buildNumber: buildNumber.toString(),
    bundleIdentifier: 'io.myapp',
    associatedDomains: [`applinks:${DEEP_LINK_URL}`],
    supportsTablet: true,
    entitlements: {
      'com.apple.developer.applesignin': ['Default'],
    },
    infoPlist: {
      CFBundleAllowMixedLocalizations: true,
      // SDK 58's iOS template turns this on, which makes StatusBar.barStyle a no-op
      UIViewControllerBasedStatusBarAppearance: false,
    },
  },
  android: {
    userInterfaceStyle: 'automatic',
    // Expo modules add the permissions they need. List only extra ones here.
    permissions: [],
    package: 'io.myapp',
    intentFilters: [
      {
        action: 'VIEW',
        autoVerify: true,
        data: {
          scheme: 'https',
          host: DEEP_LINK_URL,
          pathPrefix: '/',
        },
        category: ['BROWSABLE', 'DEFAULT'],
      },
    ],
  },
  description: 'Starter project from Cross-Platform Korea.',
  web: {bundler: 'metro', favicon: './assets/favicon.png'},
});
