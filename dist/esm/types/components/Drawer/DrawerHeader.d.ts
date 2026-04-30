import React, { PropsWithChildren } from "react";
export interface DrawerHeaderProps extends PropsWithChildren {
    className?: string;
}
export declare function DrawerHeader({ className, children }: DrawerHeaderProps): React.JSX.Element;
export default DrawerHeader;
