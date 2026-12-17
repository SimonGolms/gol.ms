import type { MetadataRoute } from 'next';

import { config } from '../utils/config';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${config.canonical}/` }];
}
