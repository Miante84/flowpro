/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Compression gzip/brotli côté serveur
  compress: true,

  // Ne pas exposer le header X-Powered-By
  poweredByHeader: false,

  // Optimisation des imports de packages (lucide-react = plus petit bundle)
  experimental: {
    optimizePackageImports: ['lucide-react', 'next-themes'],
  },

  // Images (si tu ajoutes des images externes plus tard)
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 jours
  },

  // Headers de cache et sécurité pour les assets statiques
  async headers() {
    return [
      {
        source: '/icons/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/favicon.svg',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/manifest.json',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
