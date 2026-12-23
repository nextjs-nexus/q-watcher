import { author, site } from './site';

const organizationId = `${author.url}/#business`;
const personId = `${author.url}/#person`;

// JSON-LD for the home page: the app, the website, and the developer's business that publishes it.
// The Organization and Person ids match the ones on next-nexus.dev, so agents can tell they are the same entities.
export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${site.url}/#app`,
      name: site.name,
      url: site.url,
      description: site.description,
      applicationCategory: 'EntertainmentApplication',
      operatingSystem: 'Web browser',
      isAccessibleForFree: true,
      author: { '@id': personId },
      publisher: { '@id': organizationId },
      sameAs: [site.repo],
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: 'en',
      publisher: { '@id': organizationId },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${site.url}/list?query={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: author.business,
      url: author.url,
      logo: `${author.url}/icon.svg`,
      founder: { '@id': personId },
      sameAs: [author.github, author.linkedin],
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: author.person,
      jobTitle: author.role,
      url: author.url,
      sameAs: [author.github, author.linkedin],
    },
  ],
};
