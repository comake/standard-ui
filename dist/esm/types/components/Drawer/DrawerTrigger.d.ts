import React, { PropsWithChildren } from "react";
export interface DrawerTriggerProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
}
export declare function DrawerTrigger({ asChild, className, children, }: DrawerTriggerProps): React.JSX.Element;
export default DrawerTrigger;
