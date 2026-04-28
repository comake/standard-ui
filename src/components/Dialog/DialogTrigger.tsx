"use client";
import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";

export interface DialogTriggerProps extends PropsWithChildren {
  asChild?: boolean;
  className?: string;
}

export function DialogTrigger({
  asChild,
  className,
  children,
}: DialogTriggerProps) {
  return (
    <RxDialog.Trigger asChild={asChild} className={className}>
      {children}
    </RxDialog.Trigger>
  );
}

export default DialogTrigger;
