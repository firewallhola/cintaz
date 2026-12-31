/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/cintas',
};

export default nextConfig;
import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
