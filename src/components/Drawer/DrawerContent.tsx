"use client";
import React, { PropsWithChildren, useMemo } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";

export type DrawerVariants = "primary" | "secondary";
export type DrawerSide = "left" | "right" | "top" | "bottom";
export type DrawerSize = "s" | "m" | "l" | "xl";

export interface DrawerContentProps extends PropsWithChildren {
  variant?: DrawerVariants;
  side?: DrawerSide;
  size?: DrawerSize;
  className?: string;
  overlayClassName?: string;
  hideOverlay?: boolean;
  onEscapeKeyDown?: (e: KeyboardEvent) => void;
  onPointerDownOutside?: RxDialog.DialogContentProps["onPointerDownOutside"];
  onInteractOutside?: RxDialog.DialogContentProps["onInteractOutside"];
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

const variantClassMapping: Record<DrawerVariants, string> = {
  primary: "primary",
  secondary: "secondary",
};

const sideClassMapping: Record<DrawerSide, string> = {
  left: "side-left",
  right: "side-right",
  top: "side-top",
  bottom: "side-bottom",
};

const sizeClassMapping: Record<DrawerSize, string> = {
  s: "size-s",
  m: "size-m",
  l: "size-l",
  xl: "size-xl",
};

export function DrawerContent({
  variant = "primary",
  side = "right",
  size = "m",
  className,
  overlayClassName,
  hideOverlay,
  onEscapeKeyDown,
  onPointerDownOutside,
  onInteractOutside,
  ariaLabel,
  ariaDescribedBy,
  children,
}: DrawerContentProps) {
  const contentClassName = useMemo(
    () =>
      twMerge(
        "drawer flex flex-col fixed",
        variantClassMapping[variant],
        sideClassMapping[side],
        sizeClassMapping[size],
        className
      ),
    [variant, side, size, className]
  );

  return (
    <RxDialog.Portal>
      {!hideOverlay && (
        <RxDialog.Overlay
          className={twMerge("drawer-overlay", overlayClassName)}
        />
      )}
      <RxDialog.Content
        className={contentClassName}
        onEscapeKeyDown={onEscapeKeyDown}
        onPointerDownOutside={onPointerDownOutside}
        onInteractOutside={onInteractOutside}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
      >
        {children}
      </RxDialog.Content>
    </RxDialog.Portal>
  );
}

export default DrawerContent;
