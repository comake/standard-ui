import React, { PropsWithChildren } from "react";
export type DropdownMenuVariants = "primary" | "secondary";
export type DropdownMenuSide = "top" | "right" | "bottom" | "left";
export type DropdownMenuAlign = "start" | "center" | "end";
export interface DropdownMenuContentProps extends PropsWithChildren {
    variant?: DropdownMenuVariants;
    side?: DropdownMenuSide;
    align?: DropdownMenuAlign;
    sideOffset?: number;
    alignOffset?: number;
    className?: string;
    loop?: boolean;
    ariaLabel?: string;
}
export declare function DropdownMenuContent({ variant, side, align, sideOffset, alignOffset, className, loop, ariaLabel, children, }: DropdownMenuContentProps): React.JSX.Element;
export default DropdownMenuContent;
