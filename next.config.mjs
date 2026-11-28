/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  transpilePackages: [
    "@mui/material",
    "@mui/icons-material",
    "@mui/material-nextjs",
  ],
};

export default nextConfig;
