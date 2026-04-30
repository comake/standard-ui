import React, { PropsWithChildren } from "react";
export interface DropdownMenuTriggerProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    disabled?: boolean;
}
export declare function DropdownMenuTrigger({ asChild, className, disabled, children, }: DropdownMenuTriggerProps): React.JSX.Element;
export default DropdownMenuTrigger;
