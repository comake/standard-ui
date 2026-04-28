import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export interface DialogActionsProps extends PropsWithChildren {
  className?: string;
}

export function DialogActions({ className, children }: DialogActionsProps) {
  return (
    <div className={twMerge("dialog-actions flex items-center", className)}>
      {children}
    </div>
  );
}

export default DialogActions;
