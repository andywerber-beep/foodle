/** @type {import('next').NextConfig} */
const nextConfig = {
  // This is the direct fix for the terminal error
  allowedDevOrigins: ['192.168.1.206', 'localhost:3000'],
  
  experimental: {
    serverActions: {
      allowedOrigins: ['192.168.1.206', 'localhost:3000'],
    },
  },
  async headers() {
    return [
      {
        source: "/_next/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
    ];
  }
};

module.exports = nextConfig;