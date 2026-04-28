"use client";
import React, { PropsWithChildren } from "react";
import * as RxToast from "@radix-ui/react-toast";
import { twMerge } from "tailwind-merge";

export interface ToastActionProps extends PropsWithChildren {
  altText: string;
  asChild?: boolean;
  className?: string;
}

export function ToastAction({
  altText,
  asChild,
  className,
  children,
}: ToastActionProps) {
  return (
    <RxToast.Action
      altText={altText}
      asChild={asChild}
      className={twMerge(!asChild && "toast-action", className)}
    >
      {children}
    </RxToast.Action>
  );
}

export default ToastAction;
