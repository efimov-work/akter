import type { MetadataRoute } from 'next';
import { articlePath, articles, guideUrl } from '@/lib/guide';
import { NAVIGATION } from '@/lib/navigation';
import { absolute, NOINDEX, pageImages, siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

const BUILT_AT = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  if (NOINDEX) return [];

  return [
    {
      url: `${siteUrl()}/`,
      lastModified: BUILT_AT,
      changeFrequency: 'monthly',
      priority: 1,
      images: [...pageImages().map((p) => p.url), `${siteUrl()}/opengraph-image.jpg`, `${siteUrl()}/logo.png`]
    },
    ...NAVIGATION.slice(1).map(({ href }) => ({ url: guideUrl(href) })),
    { url: guideUrl('/site-map') },
    ...articles.map((article) => ({
      url: guideUrl(articlePath(article.slug)),
      images: article.image ? [absolute(article.image.img)] : undefined
    }))
  ];
}
