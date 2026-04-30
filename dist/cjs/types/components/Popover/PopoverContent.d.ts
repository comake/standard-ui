import React, { PropsWithChildren } from "react";
import * as RxPopover from "@radix-ui/react-popover";
export type PopoverVariants = "primary" | "secondary";
export type PopoverSide = "top" | "right" | "bottom" | "left";
export type PopoverAlign = "start" | "center" | "end";
export interface PopoverContentProps extends PropsWithChildren {
    variant?: PopoverVariants;
    side?: PopoverSide;
    align?: PopoverAlign;
    sideOffset?: number;
    alignOffset?: number;
    className?: string;
    avoidCollisions?: boolean;
    onEscapeKeyDown?: (e: KeyboardEvent) => void;
    onPointerDownOutside?: RxPopover.PopoverContentProps["onPointerDownOutside"];
    onInteractOutside?: RxPopover.PopoverContentProps["onInteractOutside"];
    ariaLabel?: string;
}
export declare function PopoverContent({ variant, side, align, sideOffset, alignOffset, className, avoidCollisions, onEscapeKeyDown, onPointerDownOutside, onInteractOutside, ariaLabel, children, }: PopoverContentProps): React.JSX.Element;
export default PopoverContent;
