import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export type DrawerFooterAlignment = "start" | "center" | "end" | "between";

export interface DrawerFooterProps extends PropsWithChildren {
  className?: string;
  align?: DrawerFooterAlignment;
}

const alignClassMapping: Record<DrawerFooterAlignment, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
};

export function DrawerFooter({
  className,
  align = "end",
  children,
}: DrawerFooterProps) {
  return (
    <div
      className={twMerge(
        "drawer-footer flex items-center",
        alignClassMapping[align],
        className
      )}
    >
      {children}
    </div>
  );
}

export default DrawerFooter;
