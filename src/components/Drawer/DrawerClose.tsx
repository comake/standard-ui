"use client";
import React, { PropsWithChildren, useMemo } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";
import SvgIcon, { SvgSupportedIconProps } from "../SvgIcon";

export interface DrawerCloseProps extends PropsWithChildren {
  asChild?: boolean;
  className?: string;
  icon?: SvgSupportedIconProps["icon"];
  iconClassName?: string;
  ariaLabel?: string;
}

export function DrawerClose({
  asChild,
  className,
  icon,
  iconClassName,
  ariaLabel = "Close",
  children,
}: DrawerCloseProps) {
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
        !asChild && "drawer-close inline-flex items-center justify-center cursor-pointer",
        className
      )}
    >
      {content}
    </RxDialog.Close>
  );
}

export default DrawerClose;
