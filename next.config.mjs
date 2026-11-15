/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // O CSS do site é minúsculo: embuti-lo no HTML evita uma requisição que bloqueia a renderização.
    inlineCss: true,
  },
};

export default nextConfig;
