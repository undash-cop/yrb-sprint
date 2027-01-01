"use client";

import { useEffect } from "react";

export function ScanBoot() {
  useEffect(() => {
    let active = true;
    let api: { startScan: () => void; stopScan: () => void } | null = null;

    import("@/lib/scan").then((mod) => {
      api = mod;
      if (active) mod.startScan();
    });

    return () => {
      active = false;
      api?.stopScan();
    };
  }, []);

  return null;
}
