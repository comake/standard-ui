"use client";
import React, { PropsWithChildren, useMemo } from "react";
import * as RxToast from "@radix-ui/react-toast";
import { twMerge } from "tailwind-merge";

export type ToastVariants = "info" | "success" | "warning" | "error";

export interface ToastProps extends PropsWithChildren {
  variant?: ToastVariants;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  duration?: number;
  className?: string;
  type?: "foreground" | "background";
}

const variantClassMapping: Record<ToastVariants, string> = {
  info: "info",
  success: "success",
  warning: "warning",
  error: "error",
};

export function Toast({
  variant = "info",
  open,
  defaultOpen,
  onOpenChange,
  duration,
  className,
  type = "foreground",
  children,
}: ToastProps) {
  const rootClassName = useMemo(
    () =>
      twMerge(
        "toast flex items-start",
        variantClassMapping[variant],
        className
      ),
    [variant, className]
  );

  return (
    <RxToast.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      duration={duration}
      type={type}
      className={rootClassName}
    >
      {children}
    </RxToast.Root>
  );
}

export default Toast;
