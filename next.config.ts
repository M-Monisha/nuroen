import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  redirects: async () => [
    { source: '/agent-os', destination: '/platform/agent-os', permanent: false },
    { source: '/ops-workbench', destination: '/platform/ops-workbench', permanent: false },
    { source: '/icarus', destination: '/platform/icarus', permanent: false },
    { source: '/icarus-voice', destination: '/platform/icarus-voice', permanent: false },
    { source: '/governance', destination: '/platform/runtime-governance', permanent: false },
    { source: '/sovereign-ai', destination: '/platform/deploy-and-sovereignty', permanent: false },
    { source: '/trust', destination: '/platform/trust-and-security', permanent: false },
    { source: '/banking', destination: '/solutions/banking-and-payments', permanent: false },
    { source: '/insurance', destination: '/solutions/insurance', permanent: false },
    { source: '/healthcare', destination: '/solutions/healthcare', permanent: false },
    { source: '/manufacturing', destination: '/solutions/manufacturing', permanent: false },
    { source: '/getting-started', destination: '/solutions/getting-started', permanent: false },
  ],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
