import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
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
export declare function DialogContent({ variant, size, className, overlayClassName, hideOverlay, onEscapeKeyDown, onPointerDownOutside, onInteractOutside, ariaLabel, ariaDescribedBy, children, }: DialogContentProps): React.JSX.Element;
export default DialogContent;
