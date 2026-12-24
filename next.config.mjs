/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/sberobrazovanie",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
