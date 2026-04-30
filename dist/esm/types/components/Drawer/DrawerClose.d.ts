import React, { PropsWithChildren } from "react";
import { SvgSupportedIconProps } from "../SvgIcon";
export interface DrawerCloseProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
export declare function DrawerClose({ asChild, className, icon, iconClassName, ariaLabel, children, }: DrawerCloseProps): React.JSX.Element;
export default DrawerClose;
