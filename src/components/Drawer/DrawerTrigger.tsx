"use client";
import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";

export interface DrawerTriggerProps extends PropsWithChildren {
  asChild?: boolean;
  className?: string;
}

export function DrawerTrigger({
  asChild,
  className,
  children,
}: DrawerTriggerProps) {
  return (
    <RxDialog.Trigger asChild={asChild} className={className}>
      {children}
    </RxDialog.Trigger>
  );
}

export default DrawerTrigger;
