import type {ComponentProps} from 'react';
import type {Icon} from 'cpk-ui';
import {getLocales} from 'expo-localization';

import en from '../assets/langs/en.json';
import ko from '../assets/langs/ko.json';

import {I18n} from 'i18n-js';
const i18n = new I18n({en, ko});

i18n.defaultLocale = 'en';
i18n.enableFallback = true;
i18n.locale = getLocales()[0]?.languageTag || 'en';

/** The app language, whatever region the device adds to it (`ko-KR`, `ko-US`). */
export const getLocale = (): 'ko' | 'en' =>
  /^ko\b/i.test(i18n.locale) ? 'ko' : 'en';

export const capitalize = (
  str: string,
): ComponentProps<typeof Icon>['name'] => {
  return (str.charAt(0).toUpperCase() + str.slice(1)) as ComponentProps<
    typeof Icon
  >['name'];
};

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: K extends string | number
        ? `${K}` | (T[K] extends object ? `${K}.${NestedKeys<T[K]>}` : never)
        : never;
    }[keyof T]
  : '';

export const t = (
  param: NestedKeys<typeof en>,
  mapObj?: object,
  locale?: string,
): string => {
  const currentLocale = i18n.locale;

  if (locale) i18n.locale = locale;

  const translation = i18n.t(param, mapObj);
  i18n.locale = currentLocale;

  return translation;
};
