/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Lets a local development server recover from a locked stale cache while
  // keeping the normal `.next` directory for production deployments.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: "/index.html", destination: "/me", permanent: true },
      { source: "/store.html", destination: "/me/store", permanent: true },
      { source: "/how-often-should-you-clean-your-pool.html", destination: "/me/articles/how-often-should-you-clean-your-pool", permanent: true },
      { source: "/beginners-guide-to-pool-water-chemistry.html", destination: "/me/articles/beginners-guide-to-pool-water-chemistry", permanent: true },
      { source: "/basics-of-pool-water-balance.html", destination: "/me/articles/basics-of-pool-water-balance", permanent: true },
      { source: "/spring-pool-opening-checklist.html", destination: "/me/articles/spring-pool-opening-checklist", permanent: true }
    ];
  }
};

export default nextConfig;
