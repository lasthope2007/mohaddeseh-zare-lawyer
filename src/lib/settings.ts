import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import settingsJson from '@/data/settings.json';
import navigationJson from '@/data/navigation.json';

export interface Profile {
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
}

export interface NavItem {
  label: string;
  href: string;
}

export const settings = settingsJson;
export const navigation = navigationJson.items as NavItem[];

const profileRaw = fs.readFileSync(
  path.join(process.cwd(), 'src', 'data', 'profile.yml'),
  'utf-8'
);

export const profile = parseYaml(profileRaw) as Profile;

/** Bio split into paragraphs, with the markdown bold markers removed. */
export const bioParagraphs: string[] = profile.bio
  .split(/\n\s*\n/)
  .map((p) => p.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim())
  .filter(Boolean);
