/**
 * Single source of truth for apps that are live on the stores.
 * Project cards, the work timeline and store hover cards all read from here.
 */
export type StoreApp = {
  name: string;
  playStore?: string;
  appStore?: string;
  /** Local app icon used by store hover cards (sourced from App Store artwork). */
  icon?: string;
};

export const APPS = {
  sixteenArena: {
    name: '16Arena',
    playStore: 'https://play.google.com/store/apps/details?id=com.sixteenarena.app',
    appStore: 'https://apps.apple.com/in/app/16arena-games-esports-shop/id6759313578',
    icon: '/store-icons/16arena.jpg',
  },
  sixteenScore: {
    name: '16Score',
    playStore: 'https://play.google.com/store/apps/details?id=com.bluexkye.sixteenscore',
    appStore: 'https://apps.apple.com/in/app/16score-live-esports-scores/id6751777140',
    icon: '/store-icons/16score.jpg',
  },
  discountBuddy: {
    name: 'DiscountBuddy',
    playStore: 'https://play.google.com/store/apps/details?id=com.discountbuddy.app',
    appStore: 'https://apps.apple.com/in/app/discount-buddy-deals/id6760362068',
    icon: '/store-icons/discountbuddy.jpg',
  },
} satisfies Record<string, StoreApp>;

/** Store links for an app, in the shape the work timeline uses. */
export function storeLinksFor(app: StoreApp) {
  const links: { label: string; href: string; appName: string; icon?: string }[] = [];
  if (app.playStore) {
    links.push({ label: 'play store', href: app.playStore, appName: app.name, icon: app.icon });
  }
  if (app.appStore) {
    links.push({ label: 'app store', href: app.appStore, appName: app.name, icon: app.icon });
  }
  return links;
}
