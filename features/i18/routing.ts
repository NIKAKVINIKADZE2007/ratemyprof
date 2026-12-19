import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'ka'],
  defaultLocale: 'en',
});

export type AppLocale = (typeof routing.locales)[number];
