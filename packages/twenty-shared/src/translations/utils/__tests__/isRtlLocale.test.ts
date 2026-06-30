import { APP_LOCALES } from '@/translations/constants/AppLocales';
import { isRtlLocale } from '@/translations/utils/isRtlLocale';

describe('isRtlLocale', () => {
  it('should return true for right-to-left locales', () => {
    expect(isRtlLocale(APP_LOCALES['ar-SA'])).toBe(true);
    expect(isRtlLocale(APP_LOCALES['he-IL'])).toBe(true);
  });

  it('should return false for left-to-right locales', () => {
    expect(isRtlLocale(APP_LOCALES.en)).toBe(false);
    expect(isRtlLocale(APP_LOCALES['fr-FR'])).toBe(false);
  });
});
