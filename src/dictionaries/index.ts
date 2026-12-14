import { en } from './en';
import { pl } from './pl';
import { uk } from './uk';
import type { Locale } from '@/config/site';
export const dictionaries = { en, pl, uk };
export const getDictionary = (locale: Locale) => dictionaries[locale];
