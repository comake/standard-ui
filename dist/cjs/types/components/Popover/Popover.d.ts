import React, { PropsWithChildren } from "react";
export interface PopoverProps extends PropsWithChildren {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    modal?: boolean;
}
export declare function Popover({ open, defaultOpen, onOpenChange, modal, children, }: PopoverProps): React.JSX.Element;
export default Popover;
