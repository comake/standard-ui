import React from "react";
import { SvgExternalIconProps, SvgSupportedIconProps } from "../SvgIcon";
import { AlertVariants } from "./Alert";
export interface AlertIconProps {
    icon?: SvgSupportedIconProps["icon"] | SvgExternalIconProps["ExternalIcon"];
    variant?: AlertVariants;
    className?: string;
}
export declare function AlertIcon({ icon, variant, className }: AlertIconProps): React.JSX.Element;
export default AlertIcon;
