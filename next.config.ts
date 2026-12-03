import type { NextConfig } from "next";
import os from "os";

/** LAN IPv4 hostnames so phone/other devices can load dev client bundles (Next 16.2+). */
function getLanDevOrigins(): string[] {
  const hosts = new Set<string>();
  const ifaces = os.networkInterfaces();
  for (const addrs of Object.values(ifaces)) {
    if (!addrs) continue;
    for (const addr of addrs) {
      if (addr.family !== "IPv4" || addr.internal) continue;
      hosts.add(addr.address);
    }
  }
  return [...hosts];
}

const OLD_HOST = "priyansuchavda.vercel.app";
const NEW_ORIGIN = "https://priyanshuchavda.vercel.app";

const nextConfig: NextConfig = {
  allowedDevOrigins: getLanDevOrigins(),

  async redirects() {
    return [
      {
        // Old address → new address, path kept, permanent (308).
        // Only when the request comes in on the old host: both hosts serve this
        // same project, so an unconditional rule would loop on the new one.
        // The Search Console verification file is left alone so the old
        // property stays verified while Google follows the move.
        source: "/:path((?!google0dcfb35382dc04ef\\.html$).*)",
        has: [{ type: "host", value: OLD_HOST }],
        destination: `${NEW_ORIGIN}/:path`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;