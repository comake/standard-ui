import React, { PropsWithChildren } from "react";
import { SvgSupportedIconProps } from "../SvgIcon";
export interface DialogCloseProps extends PropsWithChildren {
    asChild?: boolean;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
export declare function DialogClose({ asChild, className, icon, iconClassName, ariaLabel, children, }: DialogCloseProps): React.JSX.Element;
export default DialogClose;
