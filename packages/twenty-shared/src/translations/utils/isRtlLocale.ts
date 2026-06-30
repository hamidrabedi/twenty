import { type AppLocale } from '@/translations/constants/AppLocales';
import { RTL_LOCALES } from '@/translations/constants/RtlLocales';

export const isRtlLocale = (locale: AppLocale): boolean =>
  RTL_LOCALES.includes(locale as (typeof RTL_LOCALES)[number]);
