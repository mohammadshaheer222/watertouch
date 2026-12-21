import React from "react";

/**
 * Lightweight passthrough wrapper — native browser CSS scroll-behavior: smooth
 * and compositor-thread scrolling provide 60/120fps responsiveness on all devices.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
