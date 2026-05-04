import React, { PropsWithChildren } from "react";
export interface PopoverTriggerProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
}
export declare function PopoverTrigger({ asChild, className, children, }: PopoverTriggerProps): React.JSX.Element;
export default PopoverTrigger;
