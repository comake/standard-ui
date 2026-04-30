import React, { PropsWithChildren } from "react";
export type DrawerFooterAlignment = "start" | "center" | "end" | "between";
export interface DrawerFooterProps extends PropsWithChildren {
    className?: string;
    align?: DrawerFooterAlignment;
}
export declare function DrawerFooter({ className, align, children, }: DrawerFooterProps): React.JSX.Element;
export default DrawerFooter;
