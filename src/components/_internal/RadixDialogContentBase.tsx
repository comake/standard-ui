"use client";
import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";

export interface RadixDialogContentBaseProps extends PropsWithChildren {
  contentClassName?: string;
  overlayClassName?: string;
  hideOverlay?: boolean;
  onEscapeKeyDown?: (e: KeyboardEvent) => void;
  onPointerDownOutside?: RxDialog.DialogContentProps["onPointerDownOutside"];
  onInteractOutside?: RxDialog.DialogContentProps["onInteractOutside"];
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

export function RadixDialogContentBase({
  contentClassName,
  overlayClassName,
  hideOverlay,
  onEscapeKeyDown,
  onPointerDownOutside,
  onInteractOutside,
  ariaLabel,
  ariaDescribedBy,
  children,
}: RadixDialogContentBaseProps) {
  return (
    <RxDialog.Portal>
      {!hideOverlay && <RxDialog.Overlay className={overlayClassName} />}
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
