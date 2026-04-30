import React, { PropsWithChildren } from "react";
export interface DrawerBodyProps extends PropsWithChildren {
    className?: string;
}
export declare function DrawerBody({ className, children }: DrawerBodyProps): React.JSX.Element;
export default DrawerBody;
