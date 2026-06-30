import { i18n } from '@lingui/core';
import { isRtlLocale } from 'twenty-shared/translations';
import { isValidLocale } from 'twenty-shared/utils';

export type TextDirection = 'ltr' | 'rtl';

export const isRtl = (): boolean =>
  isValidLocale(i18n.locale) && isRtlLocale(i18n.locale);

export const getTextDirection = (): TextDirection => (isRtl() ? 'rtl' : 'ltr');

export const getTextDirectionFromLocale = (locale: string): TextDirection =>
  isValidLocale(locale) && isRtlLocale(locale) ? 'rtl' : 'ltr';
