import { APPS } from './apps';

/** Icon lookup by app name, derived from the shared app list. */
const APP_ICONS: Record<string, string> = Object.fromEntries(
  Object.values(APPS)
    .filter((app) => app.icon)
    .map((app) => [app.name, app.icon]),
);

export function iconForApp(appName: string): string | undefined {
  // Project titles may carry a suffix, e.g. "DiscountBuddy (Client Project)".
  const baseName = appName.replace(/\s*\([^)]*\)\s*$/, '');
  return APP_ICONS[appName] ?? APP_ICONS[baseName];
}
