import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export interface DrawerHeaderProps extends PropsWithChildren {
  className?: string;
}

export function DrawerHeader({ className, children }: DrawerHeaderProps) {
  return (
    <div
      className={twMerge(
        "drawer-header flex items-center justify-between",
        className
      )}
    >
      {children}
    </div>
  );
}

export default DrawerHeader;
