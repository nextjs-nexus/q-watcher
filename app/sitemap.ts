import { getTopRatedMovies } from '@/lib/tmdb';
import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-dynamic';

const BASE_URL = site.url;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const { movies } = await getTopRatedMovies(1);

    const movieEntries: MetadataRoute.Sitemap = movies.map((movie) => ({
        url: `${BASE_URL}/movie/${movie.id}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
    }));

    return [
        {
            url: `${BASE_URL}/`,
            lastModified: site.updated,
            changeFrequency: 'monthly',
            priority: 1,
        },
        {
            url: `${BASE_URL}/list`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        ...movieEntries,
    ];
}
