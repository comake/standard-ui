"use client";
import React from "react";
import * as RxPopover from "@radix-ui/react-popover";
import { twMerge } from "tailwind-merge";

export interface PopoverArrowProps {
  className?: string;
  width?: number;
  height?: number;
}

export function PopoverArrow({
  className,
  width = 10,
  height = 5,
}: PopoverArrowProps) {
  return (
    <RxPopover.Arrow
      className={twMerge("popover-arrow", className)}
      width={width}
      height={height}
    />
  );
}

export default PopoverArrow;
