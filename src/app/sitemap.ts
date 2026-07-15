import type { MetadataRoute } from 'next';

import { SEO_LANDING_PAGES } from '@/data/seoLandingPages';
import { getAssets } from '@/lib/api';
import { SITE_URL, canonicalUrl, isProductionDeployment } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isProductionDeployment()) {
    return [];
  }

  const assets = await getAssets();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
    },
    {
      url: canonicalUrl('/work'),
      lastModified: now,
    },
    {
      url: canonicalUrl('/collab'),
      lastModified: now,
    },
    ...SEO_LANDING_PAGES.map((page) => ({
      url: canonicalUrl(`/${page.slug}`),
      lastModified: now,
    })),
  ];

  const assetRoutes: MetadataRoute.Sitemap = assets.map((asset) => ({
    url: canonicalUrl(`/work/${asset.slug}`),
    lastModified: new Date(asset.publishedAt),
  }));

  return [...staticRoutes, ...assetRoutes];
}
