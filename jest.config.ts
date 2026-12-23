/// <reference types="node" />
import type {Config} from 'jest';

process.env.TZ = 'Asia/Seoul';

export default async (): Promise<Config> => {
  return {
    // https://github.com/jefflau/jest-fetch-mock#to-setup-for-all-tests
    automock: false,
    resetMocks: false,
    preset: 'jest-expo',
    // Reanimated 4.8 needs its resolver to load the web initializers under Jest
    resolver: 'react-native-reanimated/jest/resolver',
    transform: {
      '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
    },
    transformIgnorePatterns: [
      // eslint-disable-next-line max-len
      'node_modules/(?!(?:\\.pnpm/)?((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?[/+].*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|standard-navigation|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|cpk-ui|@cpk-ui|@shopify[/+]flash-list))',
    ],
    modulePaths: ['<rootDir>'],
    moduleDirectories: ['node_modules'],
    testMatch: ['**/__tests__/**/*.ts?(x)', '**/?(*.)+(spec|test).ts?(x)'],
    moduleFileExtensions: ['js', 'ts', 'tsx', 'svg', 'png', 'json'],
    modulePathIgnorePatterns: [
      '<rootDir>/build/',
      '<rootDir>/node_modules/',
      '<rootDir>/.history/',
    ],
    moduleNameMapper: {
      '.+\\.(css|style|less|sass|scss|png|jpg|ttf|woff|woff2)$': 'babel-jest',
    },
    setupFiles: [
      '<rootDir>/test/testSetup.ts',
      './node_modules/react-native-gesture-handler/jestSetup.js',
    ],
    // The first render in a file loads React Native, which is slow without a cache
    testTimeout: 30000,
    cacheDirectory: '.jest/cache',
    setupFilesAfterEnv: ['./test/testSetupAfterEnv.ts'],
    haste: {
      defaultPlatform: 'ios',
      platforms: ['android', 'ios', 'native'],
    },
    coveragePathIgnorePatterns: ['/node_modules/'],
  };
};
