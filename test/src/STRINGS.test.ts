import {getLocales} from 'expo-localization';

jest.mock('expo-localization', () => ({getLocales: jest.fn()}));

const loadStrings = (
  languageTag?: string,
): typeof import('../../src/STRINGS') => {
  let strings: typeof import('../../src/STRINGS') | undefined;

  jest
    .mocked(getLocales)
    .mockReturnValue(
      (languageTag ? [{languageTag}] : []) as unknown as ReturnType<
        typeof getLocales
      >,
    );

  jest.isolateModules(() => {
    jest.doMock('expo-localization', () => ({getLocales}));
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    strings = require('../../src/STRINGS');
  });

  return strings!;
};

describe('STRINGS', () => {
  it.each([
    ['ko-KR', 'ko', '홈'],
    ['ko-US', 'ko', '홈'],
    ['ko', 'ko', '홈'],
    ['en-US', 'en', 'Home'],
    // Konkani, which only starts with the same letters
    ['kok-IN', 'en', 'Home'],
    ['fr-FR', 'en', 'Home'],
    [undefined, 'en', 'Home'],
  ])('reads %s as %s', (languageTag, locale, title) => {
    const {getLocale, t} = loadStrings(languageTag);

    expect(getLocale()).toBe(locale);
    expect(t('home.title')).toBe(title);
  });

  it('translates to a given locale without changing the current one', () => {
    const {getLocale, t} = loadStrings('en-US');

    expect(t('home.title', undefined, 'ko')).toBe('홈');
    expect(getLocale()).toBe('en');
  });
});
