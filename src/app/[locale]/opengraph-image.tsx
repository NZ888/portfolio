import { ImageResponse } from 'next/og';
import { isLocale, site } from '@/config/site';
import { getDictionary } from '@/dictionaries';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDictionary(isLocale(locale) ? locale : 'en');
  return new ImageResponse(<div style={{ background: '#0A0A0A', color: '#f5f5f5', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '65px 80px', fontFamily: 'sans-serif' }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24 }}><span>{site.wordmark}.</span><span style={{ color: '#C8F560' }}>{d.hero.eyebrow}</span></div><div style={{ display: 'flex', flexDirection: 'column', fontSize: 83, fontWeight: 700, letterSpacing: '-4px' }}><span>{d.hero.line1}</span><span style={{ color: '#C8F560' }}>{d.hero.line2} {d.hero.line3}</span></div><div style={{ display: 'flex', borderTop: '1px solid #262626', paddingTop: 25, color: '#A0A0A0', fontSize: 20 }}>{site.location[isLocale(locale) ? locale : 'en']} / github.com/NZ888</div></div>, size);
}
