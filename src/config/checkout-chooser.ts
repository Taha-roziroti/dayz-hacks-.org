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
    title: 'The Isle ESP',
    desc: 'Main The Isle plan (Evrima). Opens the Novaxware product checkout.',
    href: checkoutPath('tarkov'),
  },
  {
    id: 'hwid-spoofer',
    title: 'HWID Spoofer',
    desc: 'Hardware spoofer listing. Opens that product checkout.',
    href: checkoutPath('hwid-spoofer'),
  },
  {
    id: 'cloud-dma',
    title: 'Cloud DMA',
    desc: 'Cloud DMA infrastructure license. Opens Cloud DMA checkout.',
    href: checkoutPath('cloud-dma'),
  },
  {
    id: 'ugc',
    title: 'UGC',
    desc: 'UGC product listing. Opens UGC checkout.',
    href: checkoutPath('ugc'),
  },
  {
    id: 'skin-changer',
    title: 'Skin Changer',
    desc: 'Skin changer listing. Opens skin changer checkout.',
    href: checkoutPath('skin-changer'),
  },
];