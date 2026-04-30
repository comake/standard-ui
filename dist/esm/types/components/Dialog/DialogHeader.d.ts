import React, { PropsWithChildren } from "react";
export interface DialogHeaderProps extends PropsWithChildren {
    className?: string;
}
export declare function DialogHeader({ className, children }: DialogHeaderProps): React.JSX.Element;
export default DialogHeader;
