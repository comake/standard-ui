import React, { PropsWithChildren } from "react";
import { SvgSupportedIconProps } from "../SvgIcon";
export interface ToastCloseProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
export declare function ToastClose({ asChild, className, icon, iconClassName, ariaLabel, children, }: ToastCloseProps): React.JSX.Element;
export default ToastClose;
