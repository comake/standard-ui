"use client";
import React, { PropsWithChildren } from "react";
import * as RxDropdown from "@radix-ui/react-dropdown-menu";

export interface DropdownMenuTriggerProps extends PropsWithChildren {
  asChild?: boolean;
  className?: string;
  disabled?: boolean;
}

export function DropdownMenuTrigger({
  asChild,
  className,
  disabled,
  children,
}: DropdownMenuTriggerProps) {
  return (
    <RxDropdown.Trigger
      asChild={asChild}
      className={className}
      disabled={disabled}
    >
      {children}
    </RxDropdown.Trigger>
  );
}

export default DropdownMenuTrigger;
