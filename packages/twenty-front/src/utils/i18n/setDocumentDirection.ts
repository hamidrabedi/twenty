import { i18n } from '@lingui/core';

import { getTextDirectionFromLocale } from '@/localization/utils/isRtl';

export const setDocumentDirection = (locale = i18n.locale) => {
  if (typeof document === 'undefined') {
    return;
  }

  document.documentElement.dir = getTextDirectionFromLocale(locale);
};
