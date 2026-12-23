// Public facts about the site, used by robots.txt, the sitemap, llms.txt and the structured data.
export const site = {
  name: 'Q-Watcher',
  // Canonical public origin, from NEXT_PUBLIC_APP_URL like the rest of the app.
  url: (process.env.NEXT_PUBLIC_APP_URL || 'https://q-watcher.next-nexus.dev').replace(/\/+$/, ''),
  description:
    'Q-Watcher is a free movie and TV discovery app. Browse and search a catalog of top-rated movies and TV shows, open details and trailers, and keep personal To Watch and Watched lists with your own ratings.',
  // Last change to the public pages, YYYY-MM-DD. Shown to crawlers as the sitemap lastmod.
  updated: '2026-12-23',
  repo: 'https://github.com/nextjs-nexus/q-watcher',
};

// The developer who built and runs this demo.
export const author = {
  person: 'Saulius Pocevičius',
  role: 'Next.js & TypeScript Developer',
  business: 'NEXT-NEXUS',
  url: 'https://next-nexus.dev',
  caseStudy: 'https://next-nexus.dev/work/q-watcher',
  github: 'https://github.com/nextjs-nexus/',
  linkedin: 'https://www.linkedin.com/in/sauliuspocevicius/',
};

// Sign-in and account pages: nothing useful for crawlers.
export const privatePaths = [
  '/api/',
  '/signin',
  '/login',
  '/signup',
  '/verify-email',
  '/forgot-password',
  '/reset-password',
];
