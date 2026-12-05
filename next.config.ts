import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.microlink.io',
      },
    ],
  },
  allowedDevOrigins: ['192.168.0.14'],
  // Páginas dadas de baja: si alguien entra por un link viejo, lo mandamos a la home
  async redirects() {
    return [
      ...['/factura-lista', '/nexora-rrhh', '/nexora-inventario', '/nexora-finanzas'].map((source) => ({
        source,
        destination: '/',
        permanent: false,
      })),
      // Casos, blog y FAQ ahora viven en la home (los artículos /blog/... siguen existiendo)
      { source: '/casos', destination: '/#casos', permanent: false },
      { source: '/blog', destination: '/#blog', permanent: false },
      { source: '/faq', destination: '/#faq', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
