import React, { PropsWithChildren } from "react";
import { SvgSupportedIconProps } from "../SvgIcon";
export interface PopoverCloseProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
export declare function PopoverClose({ asChild, className, icon, iconClassName, ariaLabel, children, }: PopoverCloseProps): React.JSX.Element;
export default PopoverClose;
