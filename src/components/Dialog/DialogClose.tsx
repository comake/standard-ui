"use client";
import React, { PropsWithChildren, useMemo } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";
import SvgIcon, { SvgSupportedIconProps } from "../SvgIcon";

export interface DialogCloseProps extends PropsWithChildren {
  asChild?: boolean;
  className?: string;
  icon?: SvgSupportedIconProps["icon"];
  iconClassName?: string;
  ariaLabel?: string;
}

export function DialogClose({
  asChild,
  className,
  icon,
  iconClassName,
  ariaLabel = "Close",
  children,
}: DialogCloseProps) {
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
    <RxDialog.Close
      asChild={asChild}
      aria-label={ariaLabel}
      className={twMerge(
        !asChild && "dialog-close inline-flex items-center justify-center cursor-pointer",
        className
      )}
    >
      {content}
    </RxDialog.Close>
  );
}

export default DialogClose;
