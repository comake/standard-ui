"use client";
import React, { PropsWithChildren, useMemo } from "react";
import * as RxDropdown from "@radix-ui/react-dropdown-menu";
import { twMerge } from "tailwind-merge";

export type DropdownMenuVariants = "primary" | "secondary";
export type DropdownMenuSide = "top" | "right" | "bottom" | "left";
export type DropdownMenuAlign = "start" | "center" | "end";

export interface DropdownMenuContentProps extends PropsWithChildren {
  variant?: DropdownMenuVariants;
  side?: DropdownMenuSide;
  align?: DropdownMenuAlign;
  sideOffset?: number;
  alignOffset?: number;
  className?: string;
  loop?: boolean;
  ariaLabel?: string;
}

const variantClassMapping: Record<DropdownMenuVariants, string> = {
  primary: "primary",
  secondary: "secondary",
};

export function DropdownMenuContent({
  variant = "primary",
  side = "bottom",
  align = "start",
  sideOffset = 5,
  alignOffset = 0,
  className,
  loop = true,
  ariaLabel,
  children,
}: DropdownMenuContentProps) {
  const contentClassName = useMemo(
    () =>
      twMerge(
        "dropdown-menu flex flex-col",
        variantClassMapping[variant],
        className
      ),
    [variant, className]
  );

  return (
    <RxDropdown.Portal>
      <RxDropdown.Content
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        loop={loop}
        className={contentClassName}
        aria-label={ariaLabel}
      >
        {children}
      </RxDropdown.Content>
    </RxDropdown.Portal>
  );
}

export default DropdownMenuContent;
