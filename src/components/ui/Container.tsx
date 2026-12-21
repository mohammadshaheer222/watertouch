import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Shared responsive page container keeping horizontal padding outside
 * max-w-6xl so every section aligns to the exact same left and right edges.
 */
export function Container({
  children,
  className = "",
  innerClassName = "",
}: ContainerProps) {
  return (
    <div className={`px-5 sm:px-8 lg:px-12 ${className}`}>
      <div className={`max-w-6xl mx-auto ${innerClassName}`}>{children}</div>
    </div>
  );
}
