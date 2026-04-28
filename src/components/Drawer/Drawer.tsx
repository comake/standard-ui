"use client";
// react-dialog uses context. In next, import as a client-only file.
import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";

export interface DrawerProps extends PropsWithChildren {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  modal?: boolean;
}

export function Drawer({
  open,
  defaultOpen,
  onOpenChange,
  modal = true,
  children,
}: DrawerProps) {
  return (
    <RxDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      modal={modal}
    >
      {children}
    </RxDialog.Root>
  );
}

export default Drawer;
