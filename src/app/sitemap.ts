import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const siteUrl = 'https://warnerandwoods.com';
const isContactFormConfigured = Boolean(
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
    process.env.NEXT_PUBLIC_CONTACT_API_URL,
);

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/books/',
    '/characters/',
    '/characters/harbinger-in-the-night/',
    '/characters/sojourner-in-the-sky/',
    '/universe/',
    '/media/',
    '/news/',
    '/about/',
    ...(isContactFormConfigured ? ['/contact/'] : []),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
