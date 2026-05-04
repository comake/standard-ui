import React, { PropsWithChildren } from "react";
import { SvgSupportedIconProps } from "../SvgIcon";
export interface AlertCloseProps extends PropsWithChildren {
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    className?: string;
    icon?: SvgSupportedIconProps["icon"];
    iconClassName?: string;
    ariaLabel?: string;
}
export declare function AlertClose({ onClick, className, icon, iconClassName, ariaLabel, children, }: AlertCloseProps): React.JSX.Element;
export default AlertClose;
