import type { MetadataRoute } from 'next';
import { airdrops, lastUpdated } from '@/lib/airdrops';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: lastUpdated },
    { url: `${siteUrl}/airdrops`, lastModified: lastUpdated },
    { url: `${siteUrl}/about` },
    ...airdrops.map((a) => ({ url: `${siteUrl}/airdrop/${a.slug}`, lastModified: a.updatedAt })),
  ];
}
