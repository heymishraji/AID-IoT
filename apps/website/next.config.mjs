/** Static export: the site is plain files, fast on any CDN, previewable anywhere. */
export default {
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  transpilePackages: ['@aid/ui-react', '@aid/brand-library'],
  reactStrictMode: true,
  experimental: { optimizePackageImports: ['@aid/ui-react', '@tabler/icons-react'] },
};
