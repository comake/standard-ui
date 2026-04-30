import React, { PropsWithChildren } from "react";
import * as RxDialog from "@radix-ui/react-dialog";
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
export declare function DrawerContent({ variant, side, size, className, overlayClassName, hideOverlay, onEscapeKeyDown, onPointerDownOutside, onInteractOutside, ariaLabel, ariaDescribedBy, children, }: DrawerContentProps): React.JSX.Element;
export default DrawerContent;
