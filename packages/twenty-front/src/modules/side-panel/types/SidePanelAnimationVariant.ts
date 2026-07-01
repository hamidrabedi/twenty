import { type getSidePanelAnimationVariants } from '@/side-panel/constants/SidePanelAnimationVariants';

export type SidePanelAnimationVariant = keyof ReturnType<
  typeof getSidePanelAnimationVariants
>;
