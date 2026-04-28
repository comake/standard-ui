"use client";
import React, { PropsWithChildren, useMemo } from "react";
import * as RxToast from "@radix-ui/react-toast";
import { twMerge } from "tailwind-merge";
import SvgIcon, { SvgSupportedIconProps } from "../SvgIcon";

export interface ToastCloseProps extends PropsWithChildren {
  asChild?: boolean;
  className?: string;
  icon?: SvgSupportedIconProps["icon"];
  iconClassName?: string;
  ariaLabel?: string;
}

export function ToastClose({
  asChild,
  className,
  icon,
  iconClassName,
  ariaLabel = "Close",
  children,
}: ToastCloseProps) {
  const content = useMemo(() => {
    if (children) return children;
    return (
      <SvgIcon
        icon={icon ?? "close"}
        className={twMerge("icon", iconClassName)}
      />
    );
  }, [children, icon, iconClassName]);

  return (
    <RxToast.Close
      asChild={asChild}
      aria-label={ariaLabel}
      className={twMerge(
        !asChild && "toast-close inline-flex items-center justify-center cursor-pointer",
        className
      )}
    >
      {content}
    </RxToast.Close>
  );
}

export default ToastClose;
