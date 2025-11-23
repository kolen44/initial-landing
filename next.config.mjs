/** @type {import('next').NextConfig} */

import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig = withNextIntl({
  output: 'standalone',
  poweredByHeader: false,
  reactStrictMode: false,
  eslint: { ignoreDuringBuilds: true },
  webpack(config) {
    // Handle PDF canvas
    config.resolve.alias.canvas = false;

    // Handle SVGs

    const fileLoaderRule = config.module.rules.find((rule) =>
      rule.test?.test?.('.svg')
    );

    config.module.rules.push(
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/,
      },
      {
        test: /\.svg$/i,
        resourceQuery: { not: /url/ },
        use: ['@svgr/webpack'],
      }
    );

    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
  async redirects() {
    return [
      {
        source: '/',
        has: [
          {
            type: 'host',
            value: 'newme.io',
          },
        ],
        destination: 'https://a.newme.io',
        permanent: true,
      },
      {
        source: '/waitlist',
        destination: 'https://start.newme.io/blgr-newme?utm_source=waitlist&utm_medium=redirect&utm_campaign=blgr&utm_content=blgr-newme',
        permanent: true,
      },
      {
        source: '/',
        destination: 'https://a.newme.io',
        permanent: true,
      },
    ];
  },
});

export default nextConfig;
