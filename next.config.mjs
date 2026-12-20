import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Site URL and base path are read from src/data/settings.json so the owner
 * (or Pages CMS) can move the site between a project repository and a
 * custom domain without touching code.
 */
const settingsPath = fileURLToPath(new URL('./src/data/settings.json', import.meta.url));
const settings = JSON.parse(readFileSync(settingsPath, 'utf-8'));
const basePath = (settings.basePath || '').replace(/\/+$/, '');
const projectRoot = fileURLToPath(new URL('.', import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: basePath || undefined,
  trailingSlash: true,
  images: {
    // Static export on GitHub Pages: images are served exactly as they are in public/.
    unoptimized: true,
  },
  turbopack: {
    root: projectRoot,
  },
  // Do not auto-generate AGENTS.md / upgrade notes inside the repository.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
