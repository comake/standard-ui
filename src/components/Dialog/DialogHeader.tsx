import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export interface DialogHeaderProps extends PropsWithChildren {
  className?: string;
}

export function DialogHeader({ className, children }: DialogHeaderProps) {
  return (
    <div className={twMerge("dialog-header flex flex-col", className)}>
      {children}
    </div>
  );
}

export default DialogHeader;
