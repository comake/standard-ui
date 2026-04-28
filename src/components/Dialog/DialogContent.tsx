"use client";
import React, { PropsWithChildren, useMemo } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";

export type DialogVariants = "primary" | "secondary";
export type DialogSize = "s" | "m" | "l" | "xl";

export interface DialogContentProps extends PropsWithChildren {
  variant?: DialogVariants;
  size?: DialogSize;
  className?: string;
  overlayClassName?: string;
  hideOverlay?: boolean;
  onEscapeKeyDown?: (e: KeyboardEvent) => void;
  onPointerDownOutside?: RxDialog.DialogContentProps["onPointerDownOutside"];
  onInteractOutside?: RxDialog.DialogContentProps["onInteractOutside"];
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

const variantClassMapping: Record<DialogVariants, string> = {
  primary: "primary",
  secondary: "secondary",
};

const sizeClassMapping: Record<DialogSize, string> = {
  s: "size-s",
  m: "size-m",
  l: "size-l",
  xl: "size-xl",
};

export function DialogContent({
  variant = "primary",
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
}: DialogContentProps) {
  const contentClassName = useMemo(
    () =>
      twMerge(
        "dialog flex flex-col",
        variantClassMapping[variant],
        sizeClassMapping[size],
        className
      ),
    [variant, size, className]
  );

  return (
    <RxDialog.Portal>
      {!hideOverlay && (
        <RxDialog.Overlay
          className={twMerge("dialog-overlay", overlayClassName)}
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

export default DialogContent;
