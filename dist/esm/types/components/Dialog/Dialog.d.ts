import React, { PropsWithChildren } from "react";
export interface DialogProps extends PropsWithChildren {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    modal?: boolean;
}
export declare function Dialog({ open, defaultOpen, onOpenChange, modal, children, }: DialogProps): React.JSX.Element;
export default Dialog;
