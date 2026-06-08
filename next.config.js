/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Cho phép load ảnh avatar từ Google, Facebook
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "graph.facebook.com",
        pathname: "/**",
      },
    ],
  },
};
 
module.exports = nextConfig;
 
