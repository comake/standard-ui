"use client";
// react-dropdown-menu uses context. In next, import as a client-only file.
import React, { PropsWithChildren } from "react";
import * as RxDropdown from "@radix-ui/react-dropdown-menu";

export interface DropdownMenuProps extends PropsWithChildren {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  modal?: boolean;
}

export function DropdownMenu({
  open,
  defaultOpen,
  onOpenChange,
  modal,
  children,
}: DropdownMenuProps) {
  return (
    <RxDropdown.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      modal={modal}
    >
      {children}
    </RxDropdown.Root>
  );
}

export default DropdownMenu;
