"use client";
import React, { PropsWithChildren, useMemo } from "react";
import * as RxPopover from "@radix-ui/react-popover";
import { twMerge } from "tailwind-merge";

export type PopoverVariants = "primary" | "secondary";
export type PopoverSide = "top" | "right" | "bottom" | "left";
export type PopoverAlign = "start" | "center" | "end";

export interface PopoverContentProps extends PropsWithChildren {
  variant?: PopoverVariants;
  side?: PopoverSide;
  align?: PopoverAlign;
  sideOffset?: number;
  alignOffset?: number;
  className?: string;
  avoidCollisions?: boolean;
  onEscapeKeyDown?: (e: KeyboardEvent) => void;
  onPointerDownOutside?: RxPopover.PopoverContentProps["onPointerDownOutside"];
  onInteractOutside?: RxPopover.PopoverContentProps["onInteractOutside"];
  ariaLabel?: string;
}

const variantClassMapping: Record<PopoverVariants, string> = {
  primary: "primary",
  secondary: "secondary",
};

export function PopoverContent({
  variant = "primary",
  side = "bottom",
  align = "center",
  sideOffset = 5,
  alignOffset = 0,
  className,
  avoidCollisions = true,
  onEscapeKeyDown,
  onPointerDownOutside,
  onInteractOutside,
  ariaLabel,
  children,
}: PopoverContentProps) {
  const contentClassName = useMemo(
    () => twMerge("popover", variantClassMapping[variant], className),
    [variant, className]
  );

  return (
    <RxPopover.Portal>
      <RxPopover.Content
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        avoidCollisions={avoidCollisions}
        className={contentClassName}
        onEscapeKeyDown={onEscapeKeyDown}
        onPointerDownOutside={onPointerDownOutside}
        onInteractOutside={onInteractOutside}
        aria-label={ariaLabel}
      >
        {children}
      </RxPopover.Content>
    </RxPopover.Portal>
  );
}

export default PopoverContent;
