/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // export a fully static site (no server) for Render Static Site hosting
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
