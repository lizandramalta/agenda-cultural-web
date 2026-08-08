import type React from "react";

export function SectionLayout({ children }: { children: React.ReactElement }) {
  return (
    <div className="mx-auto flex w-full max-w-[144rem] flex-col px-layout-gutter-mobile md:px-layout-gutter-tablet lg:px-layout-gutter-desktop xl:px-layout-gutter-wide">
      {children}
    </div>
  );
}
