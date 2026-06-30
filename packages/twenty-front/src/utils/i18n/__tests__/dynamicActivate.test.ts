import { dynamicActivate } from '~/utils/i18n/dynamicActivate';

describe('dynamicActivate', () => {
  it('should set document direction to rtl when activating Arabic', async () => {
    await dynamicActivate('ar-SA');

    expect(document.documentElement.dir).toBe('rtl');
  });

  it('should set document direction to ltr when activating English', async () => {
    await dynamicActivate('en');

    expect(document.documentElement.dir).toBe('ltr');
  });
});
