import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, locales, site } from '@/config/site';
import { getDictionary } from '@/dictionaries';
import { Header } from '@/components/layout/header';
import '@fontsource/geist/latin-400.css';
import '@fontsource/geist/latin-500.css';
import '@fontsource/geist/latin-600.css';
import '@fontsource/geist/latin-700.css';
import '@fontsource/geist/latin-ext-400.css';
import '@fontsource/geist/latin-ext-500.css';
import '@fontsource/geist/latin-ext-600.css';
import '@fontsource/geist/latin-ext-700.css';
import '@fontsource/geist/cyrillic-400.css';
import '@fontsource/geist/cyrillic-500.css';
import '@fontsource/geist/cyrillic-600.css';
import '@fontsource/geist/cyrillic-700.css';
import '@fontsource/geist-mono/latin-400.css';
import '@fontsource/geist-mono/latin-ext-400.css';
import '@fontsource/geist-mono/cyrillic-400.css';
import '../globals.css';
export const dynamicParams = false;
export function generateStaticParams() { return locales.map(locale => ({ locale })); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  return { title: d.meta.title, description: d.meta.description, metadataBase: site.url ? new URL(site.url) : undefined, alternates: site.url ? { canonical: `${site.url}/${locale}`, languages: Object.fromEntries(locales.map(l => [l, `${site.url}/${l}`])) } : undefined, openGraph: { title: d.meta.title, description: d.meta.description, type: 'website', locale: { en: 'en_US', pl: 'pl_PL', uk: 'uk_UA' }[locale], images: [{ url: site.url ? `${site.url}/${locale}/opengraph-image` : `/${locale}/opengraph-image`, width: 1200, height: 630 }] }, twitter: { card: 'summary_large_image', title: d.meta.title, description: d.meta.description, images: [site.url ? `${site.url}/${locale}/opengraph-image` : `/${locale}/opengraph-image`] }, icons: { icon: '/icon.svg' } };
}
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: site.name || site.wordmark, jobTitle: site.title, address: { '@type': 'PostalAddress', addressLocality: 'Warsaw', addressCountry: 'PL' }, sameAs: [site.github, ...(site.linkedin ? [site.linkedin] : [])], ...(site.url ? { url: `${site.url}/${locale}` } : {}) };
  return <html lang={locale}><body><a className="skip-link" href="#main-content">{d.skip}</a><Header locale={locale} d={d}/>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}/></body></html>;
}
