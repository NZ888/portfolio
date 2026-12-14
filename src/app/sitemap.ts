import type { MetadataRoute } from 'next';
import { site, locales } from '@/config/site';
export default function sitemap(): MetadataRoute.Sitemap { return site.url ? locales.map(locale => ({ url: `${site.url}/${locale}`, alternates: { languages: Object.fromEntries(locales.map(l => [l, `${site.url}/${l}`])) } })) : []; }
