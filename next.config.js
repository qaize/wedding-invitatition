/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Cloudinary — semua subdomain
      { protocol: "https", hostname: "res.cloudinary.com" },
      // Picsum placeholder (development/demo)
      { protocol: "https", hostname: "picsum.photos" },
      // fastly CDN Picsum
      { protocol: "https", hostname: "fastly.picsum.photos" },
      // Google user content (foto profil, dll)
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
};

module.exports = nextConfig;
