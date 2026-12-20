import type { MetadataRoute } from 'next';
import { absoluteUrl } from '../site/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: absoluteUrl() }];
}
