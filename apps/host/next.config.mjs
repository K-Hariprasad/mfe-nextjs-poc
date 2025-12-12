/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/dashboard/:path*',
        destination: 'http://localhost:3001/dashboard/:path*',
      },
      {
        source: '/analytics/:path*',
        destination: 'http://localhost:3002/analytics/:path*',
      },
      {
        source: '/settings/:path*',
        destination: 'http://localhost:3003/settings/:path*',
      },
    ];
  },
};

export default nextConfig;
