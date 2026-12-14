export const site = {
  wordmark: 'NZ888',
  name: '', // Optional real name; the public handle is used until configured.
  title: 'Full-Stack Developer',
  teamSize: 17,
  leadershipRole: 'Product Owner · Backend Tech Lead',
  education: { en: 'Studying software development', pl: 'Nauka tworzenia oprogramowania', uk: 'Вивчаю розробку програм' },
  focus: { en: 'Maintainable systems', pl: 'Systemy łatwe w utrzymaniu', uk: 'Системи, які легко підтримувати' },
  location: { en: 'Warsaw, Poland', pl: 'Warszawa, Polska', uk: 'Варшава, Польща' },
  github: 'https://github.com/NZ888',
  email: '',
  linkedin: '',
  cv: '', // Add a real PDF to public/ and configure its path here.
  url: '', // Set the absolute production URL to enable canonical URLs and sitemap entries.
};
export const locales = ['en', 'pl', 'uk'] as const;
export type Locale = typeof locales[number];
export function isLocale(value: string): value is Locale { return locales.includes(value as Locale); }
