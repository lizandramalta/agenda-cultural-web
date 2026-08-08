import type React from "react";

export function SectionLayout({ children }: { children: React.ReactElement }) {
  return <div className="flex flex-col px-inset-lg">{children}</div>;
}
