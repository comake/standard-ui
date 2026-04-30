import React, { PropsWithChildren } from "react";
export interface DropdownMenuProps extends PropsWithChildren {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    modal?: boolean;
}
export declare function DropdownMenu({ open, defaultOpen, onOpenChange, modal, children, }: DropdownMenuProps): React.JSX.Element;
export default DropdownMenu;
