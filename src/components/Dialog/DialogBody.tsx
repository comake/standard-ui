import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export interface DialogBodyProps extends PropsWithChildren {
  className?: string;
}

export function DialogBody({ className, children }: DialogBodyProps) {
  return (
    <div className={twMerge("dialog-body flex-1 overflow-auto", className)}>
      {children}
    </div>
  );
}

export default DialogBody;
