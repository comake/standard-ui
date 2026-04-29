"use client";
import React, { PropsWithChildren } from "react";
import * as RxPopover from "@radix-ui/react-popover";
import { twMerge } from "tailwind-merge";
import { SvgSupportedIconProps } from "../SvgIcon";
import { useCloseContent } from "../_internal/closeContent";

export interface PopoverCloseProps extends PropsWithChildren {
  asChild?: boolean;
  className?: string;
  icon?: SvgSupportedIconProps["icon"];
  iconClassName?: string;
  ariaLabel?: string;
}

export function PopoverClose({
  asChild,
  className,
  icon,
  iconClassName,
  ariaLabel = "Close",
  children,
}: PopoverCloseProps) {
  const content = useCloseContent(children, icon, iconClassName);

  return (
    <RxPopover.Close
      asChild={asChild}
      aria-label={ariaLabel}
      className={twMerge(
        !asChild && "popover-close inline-flex items-center justify-center cursor-pointer",
        className
      )}
    >
      {content}
    </RxPopover.Close>
  );
}

export default PopoverClose;
