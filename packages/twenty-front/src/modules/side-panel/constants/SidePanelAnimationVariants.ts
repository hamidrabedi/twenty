import {
  type ThemeType,
  themeCssVariables,
} from 'twenty-ui/theme-constants';

export const getSidePanelAnimationVariants = (
  direction: ThemeType['direction'],
) => ({
  fullScreen: {
    x: '0%',
    width: '100%',
    height: '100%',
    bottom: '0',
    top: '0',
  },
  normal: {
    x: '0%',
    width: themeCssVariables.sidePanelWidth,
    height: '100%',
    bottom: '0',
    top: '0',
  },
  closed: {
    x: direction === 'rtl' ? '-100%' : '100%',
    width: themeCssVariables.sidePanelWidth,
    height: '100%',
    bottom: '0',
    top: 'auto',
  },
});

export const SIDE_PANEL_ANIMATION_VARIANTS =
  getSidePanelAnimationVariants('ltr');
