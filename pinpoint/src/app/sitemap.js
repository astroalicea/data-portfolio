const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

// Only the public marketing pages; the app screens live on the user's device.
export default function sitemap() {
  return [
    { url: `${SITE_URL}/welcome`, priority: 1 },
    { url: `${SITE_URL}/pro`, priority: 0.5 },
  ];
}
