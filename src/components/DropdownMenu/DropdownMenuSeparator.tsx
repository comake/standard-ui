"use client";
import React from "react";
import * as RxDropdown from "@radix-ui/react-dropdown-menu";
import { twMerge } from "tailwind-merge";

export interface DropdownMenuSeparatorProps {
  className?: string;
}

export function DropdownMenuSeparator({
  className,
}: DropdownMenuSeparatorProps) {
  return (
    <RxDropdown.Separator
      className={twMerge("dropdown-menu-separator", className)}
    />
  );
}

export default DropdownMenuSeparator;
