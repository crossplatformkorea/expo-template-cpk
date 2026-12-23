/**
 * monkey patching the locale to avoid the error:
 * Something went wrong initializing the native ReactLocalization module
 * https://gist.github.com/MoOx/08b465c3eac9e36e683929532472d1e0
 */
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';
import type {GlobalWithFetchMock} from 'jest-fetch-mock';

const customGlobal: GlobalWithFetchMock = global as GlobalWithFetchMock &
  // eslint-disable-next-line no-undef
  typeof globalThis;

// eslint-disable-next-line @typescript-eslint/no-require-imports
customGlobal.fetch = require('jest-fetch-mock');
customGlobal.fetchMock = customGlobal.fetch;

jest.mock('expo-router');
jest.mock('@expo/react-native-action-sheet', () => ({
  ActionSheetProvider: ({children}: {children: unknown}) => children,
  useActionSheet: () => ({showActionSheetWithOptions: jest.fn()}),
}));

// Without the insets of a device the provider renders none of its children
jest.mock(
  'react-native-safe-area-context',
  () =>
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('expo-font', () => ({
  isLoaded: () => true,
  loadAsync: async () => {},
  useFonts: () => [true, null],
}));

jest.mock('expo-localization', () => ({
  locale: 'en',
  locales: ['en'],
  timezone: 'Asia/Seoul',
  isoCurrencyCodes: ['USD'],
  region: 'US',
  isRTL: false,
  getLocales: () => [
    {
      languageTag: 'en',
      languageCode: 'en',
      regionCode: 'US',
      currencyCode: 'USD',
      currencySymbol: '$',
      decimalSeparator: '.',
      digitGroupingSeparator: ',',
    },
  ],
}));

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);
jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter');

jest.mock('react-native-reanimated', () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require('react-native-reanimated/mock'),
);

// Gesture Handler 3 asks Worklets for the UI runtime, which the web build
// that Jest loads throws on
jest.mock('react-native-worklets', () => ({
  ...jest.requireActual('react-native-worklets'),
  getUIRuntimeHolder: () => ({}),
}));

if (!global.Window) {
  Object.defineProperty(global, 'Window', {
    value: window.constructor,
    writable: true,
    enumerable: true,
    configurable: true,
  });
}
