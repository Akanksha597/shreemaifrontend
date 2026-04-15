/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',   // ✅ this creates 'out' folder
  images: {
    unoptimized: true, // required for static export
  },
};

module.exports = nextConfig;