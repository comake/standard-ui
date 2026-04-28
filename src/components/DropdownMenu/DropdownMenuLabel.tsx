"use client";
import React, { PropsWithChildren } from "react";
import * as RxDropdown from "@radix-ui/react-dropdown-menu";
import { twMerge } from "tailwind-merge";

export interface DropdownMenuLabelProps extends PropsWithChildren {
  className?: string;
}

export function DropdownMenuLabel({
  className,
  children,
}: DropdownMenuLabelProps) {
  return (
    <RxDropdown.Label className={twMerge("dropdown-menu-label", className)}>
      {children}
    </RxDropdown.Label>
  );
}

export default DropdownMenuLabel;
