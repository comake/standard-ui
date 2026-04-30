import React, { PropsWithChildren } from "react";
export interface DrawerProps extends PropsWithChildren {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    modal?: boolean;
}
export declare function Drawer({ open, defaultOpen, onOpenChange, modal, children, }: DrawerProps): React.JSX.Element;
export default Drawer;
