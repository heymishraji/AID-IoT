/** Static export: the site is plain files, fast on any CDN, previewable anywhere. */
const preview = process.env.AID_PREVIEW === '1'; // relative asset paths for previews served from a sub-folder
export default {
  output: 'export',
  assetPrefix: preview ? '.' : undefined,
  env: { NEXT_PUBLIC_BASE: preview ? '.' : '' },
  trailingSlash: false,
  images: { unoptimized: true },
  transpilePackages: ['@aid/ui-react', '@aid/brand-library'],
  reactStrictMode: true,
  experimental: { optimizePackageImports: ['@aid/ui-react', '@tabler/icons-react'] },
};
