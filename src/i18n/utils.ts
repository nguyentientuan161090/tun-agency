// src/i18n/utils.ts - Helper utilities for i18n
import type { Locale } from '../lib/i18n';
import translations from './ui';

/**
 * Get current locale from URL path
 * @param path - The URL path (e.g., "/vi/projects" or "/")
 * @returns The locale code or default locale
 */
export const getLocaleFromPath = (path: string): Locale => {
  const parts = path.split('/').filter(Boolean);
  
  // Check if first segment is a valid locale
  if (parts.length > 0 && ['en', 'vi'].includes(parts[0])) {
    return parts[0] as Locale;
  }
  
  return 'en'; // default locale
};

/**
 * Get locale prefix for routing
 * @param locale - The locale code
 * @returns The prefix string (empty for default locale)
 */
export const getLocalePrefix = (locale: Locale): string => {
  return locale === 'en' ? '' : `/${locale}`;
};

/**
 * Transform route to preserve hash锚点
 * @param path - The current path
 * @param newLocale - The target locale
 * @returns The transformed path with preserved hash
 */
export const transformRoute = (path: string, newLocale: Locale): string => {
  // Extract hash if exists
  const [pathname, hash] = path.split('#');
  const currentLocale = getLocaleFromPath(pathname);
  
  if (currentLocale === newLocale) {
    return path;
  }
  
  // Build new path
  let newPath = pathname;
  
  // Remove existing locale prefix if present
  if (currentLocale && newPath.startsWith(`/${currentLocale}`)) {
    newPath = newPath.substring(currentLocale.length + 1);
  }
  
  // Add new locale prefix (except for default)
  if (newLocale !== 'en') {
    newPath = `/${newLocale}${newPath}`;
  }
  
  // Reattach hash
  if (hash) {
    newPath += `#${hash}`;
  }
  
  return newPath;
};

/**
 * Get alternate locales for <link rel="alternate">
 * @param currentLocale - The current locale
 * @param path - The current path
 * @returns Array of { hreflang, href }
 */
export const getAlternateLocales = (currentLocale: Locale, path: string): Array<{ hreflang: string; href: string }> => {
  const locales: Array<{ locale: string; hreflang: string }> = [
    { locale: 'en', hreflang: 'en' },
    { locale: 'vi', hreflang: 'vi-VN' },
  ];
  
  return locales.map(({ locale, hreflang }) => {
    const href = transformRoute(path, locale);
    return { hreflang, href };
  });
};

/**
 * Get translated route for a specific section
 * @param locale - The locale
 * @param hash - The hash (e.g., "#home", "#about", "#projects", "#contact")
 * @returns The translated route
 */
export const getSectionRoute = (locale: Locale, hash: string): string => {
  const prefix = getLocalePrefix(locale);
  return `${prefix}${hash}`;
};

/**
 * Check if a locale is the default locale
 * @param locale - The locale to check
 * @returns True if it's the default locale
 */
export const isDefaultLocale = (locale: Locale): boolean => {
  return locale === 'en';
};

/**
 * Get nested translation value
 * @param section - The translation section (e.g., 'nav', 'hero', 'chat')
 * @param field - The field name (e.g., 'home', 'welcome')
 * @param locale - The locale
 * @returns The translated string
 */
export const t = (section: keyof typeof translations, field: string, locale: Locale): string => {
  const translationsBySection = translations[locale];
  if (!translationsBySection) {
    return '';
  }
  // @ts-expect-error - dynamic key access
  return translationsBySection[section]?.[field] || '';
};
