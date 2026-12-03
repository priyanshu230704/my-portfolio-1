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

const nextConfig: NextConfig = {
  allowedDevOrigins: getLanDevOrigins(),
};

export default nextConfig;