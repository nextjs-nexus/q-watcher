import { privatePaths, site } from '@/lib/site';

// A route handler rather than app/robots.ts, because the metadata API cannot emit the Content-Signal directive.
export const dynamic = 'force-static';

// Content Signals (https://contentsignals.org): search and AI answers may use the pages; AI model training may not.
const disallow = privatePaths
  .map((path) => `Disallow: ${path}`)
  .join('\n');

const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
${disallow}

Sitemap: ${site.url}/sitemap.xml
`;

export function GET() {
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
