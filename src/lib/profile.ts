import { parse } from 'yaml';
// محتوای YAML هنگام build به‌صورت متن داخل بسته قرار می‌گیرد
// (بدون وابستگی به فایل سیستم در زمان اجرا)
import profileRaw from '../data/profile.yml?raw';

export const profile = parse(profileRaw) as {
  name: string;
  nameEn: string;
  title: string;
  tagline: string;
  education: string;
  location: string;
  portrait: string;
  portraitAlt: string;
  bio: string;
  focusAreas: string[];
};
