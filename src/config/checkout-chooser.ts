import { checkoutPath, type CheckoutProduct } from './checkout';

export type ChooserOption = {
  id: CheckoutProduct;
  title: string;
  desc: string;
  href: string;
};

/** Shown whenever a visitor clicks any buy / checkout control. */
export const CHECKOUT_CHOOSER_OPTIONS: ChooserOption[] = [
  {
    id: 'tarkov',
    title: 'DayZ Hacks',
    desc: 'Main DayZ product listing with ESP, aimbot and world features.',
    href: checkoutPath('tarkov'),
  },
  {
    id: 'cloud-dma',
    title: 'Cloud DMA',
    desc: 'Hyper-V Cloud DMA setup listed for DayZ.',
    href: checkoutPath('cloud-dma'),
  },
  {
    id: 'hwid-spoofer',
    title: 'HWID Spoofer',
    desc: 'Hardware spoofer with listed DayZ BattlEye compatibility.',
    href: checkoutPath('hwid-spoofer'),
  },
  {
    id: 'skin-changer',
    title: 'Skin Changer',
    desc: 'Skin changer product listing.',
    href: checkoutPath('skin-changer'),
  },
  {
    id: 'ugc',
    title: 'UGC',
    desc: 'UGC product listing.',
    href: checkoutPath('ugc'),
  },
];