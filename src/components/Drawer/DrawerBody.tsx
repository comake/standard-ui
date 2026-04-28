import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export interface DrawerBodyProps extends PropsWithChildren {
  className?: string;
}

export function DrawerBody({ className, children }: DrawerBodyProps) {
  return (
    <div className={twMerge("drawer-body flex-1 overflow-auto", className)}>
      {children}
    </div>
  );
}

export default DrawerBody;
