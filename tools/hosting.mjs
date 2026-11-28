const vercel = process.env.VERCEL === '1';
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (vercel ? '' : '/Software-Engineer');
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercel && vercelHost ? `https://${vercelHost}${basePath}` : `https://yasseralsaman.github.io${basePath}`);
