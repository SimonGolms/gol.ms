import type { MetadataRoute } from 'next';
import { themeColors } from '../components/Theme/palette';
import { siteManifest } from '../site/site';

export default function manifest(): MetadataRoute.Manifest {
  return siteManifest(themeColors.dark);
}
