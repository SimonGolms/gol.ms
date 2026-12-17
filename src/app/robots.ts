import type { MetadataRoute } from 'next';

import { config } from '../utils/config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { allow: '/', userAgent: '*' },
    sitemap: `${config.canonical}/sitemap.xml`,
  };
}
