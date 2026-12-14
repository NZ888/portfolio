import { notFound } from 'next/navigation';
import { isLocale } from '@/config/site';
import { getDictionary } from '@/dictionaries';
import { Portfolio } from '@/components/sections/portfolio';
export default async function Page({ params }: { params: Promise<{ locale: string }> }) { const { locale } = await params; if (!isLocale(locale)) notFound(); return <Portfolio locale={locale} d={getDictionary(locale)}/>; }
