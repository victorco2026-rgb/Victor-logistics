import { MetadataRoute } from 'next';
import { containers } from '@/data/containers';
import { cabins } from '@/data/cabins';

const BASE_URL = 'https://www.victorandco.co.in';

export default function sitemap(): MetadataRoute.Sitemap {
  // Static Routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/network`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services/container-trading`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/custom-clearance`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/fabricated-cabins`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/prefab-cabins`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/sea-freight`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  // Dynamic Routes
  const containerRoutes: MetadataRoute.Sitemap = containers.map((container) => ({
    url: `${BASE_URL}/services/container-trading/${container.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const fabricatedCabinRoutes: MetadataRoute.Sitemap = cabins
    .filter((cabin) => cabin.builtType === 'Fabricated')
    .map((cabin) => ({
      url: `${BASE_URL}/services/fabricated-cabins/${cabin.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

  const prefabCabinRoutes: MetadataRoute.Sitemap = cabins
    .filter((cabin) => cabin.builtType === 'Prefab')
    .map((cabin) => ({
      url: `${BASE_URL}/services/prefab-cabins/${cabin.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));

  return [
    ...staticRoutes,
    ...containerRoutes,
    ...fabricatedCabinRoutes,
    ...prefabCabinRoutes,
  ];
}
