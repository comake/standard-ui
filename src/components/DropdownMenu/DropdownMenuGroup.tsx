"use client";
import React, { PropsWithChildren } from "react";
import * as RxDropdown from "@radix-ui/react-dropdown-menu";
import { twMerge } from "tailwind-merge";

export interface DropdownMenuGroupProps extends PropsWithChildren {
  className?: string;
}

export function DropdownMenuGroup({
  className,
  children,
}: DropdownMenuGroupProps) {
  return (
    <RxDropdown.Group className={twMerge("dropdown-menu-group", className)}>
      {children}
    </RxDropdown.Group>
  );
}

export default DropdownMenuGroup;
