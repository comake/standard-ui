"use client";
// react-popover uses context. In next, import as a client-only file.
import React, { PropsWithChildren } from "react";
import * as RxPopover from "@radix-ui/react-popover";

export interface PopoverProps extends PropsWithChildren {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  modal?: boolean;
}

export function Popover({
  open,
  defaultOpen,
  onOpenChange,
  modal,
  children,
}: PopoverProps) {
  return (
    <RxPopover.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      modal={modal}
    >
      {children}
    </RxPopover.Root>
  );
}

export default Popover;
