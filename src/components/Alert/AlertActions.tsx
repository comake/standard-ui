import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export interface AlertActionsProps extends PropsWithChildren {
  className?: string;
}

export function AlertActions({ className, children }: AlertActionsProps) {
  return (
    <div className={twMerge("alert-actions flex items-center", className)}>
      {children}
    </div>
  );
}

export default AlertActions;
