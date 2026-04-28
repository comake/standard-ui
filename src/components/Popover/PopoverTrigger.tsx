"use client";
import React, { PropsWithChildren } from "react";
import * as RxPopover from "@radix-ui/react-popover";

export interface PopoverTriggerProps extends PropsWithChildren {
  asChild?: boolean;
  className?: string;
}

export function PopoverTrigger({
  asChild,
  className,
  children,
}: PopoverTriggerProps) {
  return (
    <RxPopover.Trigger asChild={asChild} className={className}>
      {children}
    </RxPopover.Trigger>
  );
}

export default PopoverTrigger;
