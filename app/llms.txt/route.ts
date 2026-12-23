import { author, site } from '@/lib/site';

// Built once at build time from lib/site.ts.
export const dynamic = 'force-static';

export function GET() {
  const body = `# ${site.name}

> ${site.description}

${site.name} is a working portfolio demo by ${author.person}, a ${author.role} (${author.business}). It is free to use. Anyone can browse, search and open titles without an account; a shared demo account or a free sign-up adds personal lists and ratings.

Movie and TV data comes from the TMDB API. This product uses the TMDB API but is not endorsed or certified by TMDB.

## Pages

- [Home](${site.url}/): what Q-Watcher does
- [Catalog](${site.url}/list): top-rated movies and TV shows, with search by title or actor and filters by type and genre. Filters are URL parameters, for example ${site.url}/list?type=2 for TV shows
- Movie details: ${site.url}/movie/{TMDB movie ID}, with overview, ratings and trailer
- TV show details: ${site.url}/tv/{TMDB TV ID}

## About this project

- [Case study](${author.caseStudy}): how it is built and why
- [Source code](${site.repo})
- Built with Next.js, React, TypeScript, the TMDB API, MariaDB, Better Auth and Tailwind CSS

## Author

- [${author.business}](${author.url})
- [GitHub](${author.github})
- [LinkedIn](${author.linkedin})
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
