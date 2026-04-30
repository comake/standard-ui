import React, { PropsWithChildren } from "react";
export interface DialogTriggerProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
}
export declare function DialogTrigger({ asChild, className, children, }: DialogTriggerProps): React.JSX.Element;
export default DialogTrigger;
