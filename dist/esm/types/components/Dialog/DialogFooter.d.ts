import React, { PropsWithChildren } from "react";
export type DialogFooterAlignment = "start" | "center" | "end" | "between";
export interface DialogFooterProps extends PropsWithChildren {
    className?: string;
    align?: DialogFooterAlignment;
}
export declare function DialogFooter({ className, align, children, }: DialogFooterProps): React.JSX.Element;
export default DialogFooter;
