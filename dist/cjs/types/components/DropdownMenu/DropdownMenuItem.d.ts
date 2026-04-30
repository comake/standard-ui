import React, { PropsWithChildren } from "react";
import { SvgExternalIconProps, SvgSupportedIconProps } from "../SvgIcon";
export type DropdownMenuItemColorVariant = "default" | "red" | "green";
export interface DropdownMenuItemProps extends PropsWithChildren {
    onSelect?: (e: Event) => void;
    disabled?: boolean;
    startIcon?: SvgSupportedIconProps["icon"] | SvgExternalIconProps["ExternalIcon"];
    startIconClass?: string;
    endIcon?: SvgSupportedIconProps["icon"] | SvgExternalIconProps["ExternalIcon"];
    endIconClass?: string;
    colorVariant?: DropdownMenuItemColorVariant;
    className?: string;
    textValue?: string;
}
export declare function DropdownMenuItem({ onSelect, disabled, startIcon, startIconClass, endIcon, endIconClass, colorVariant, className, textValue, children, }: DropdownMenuItemProps): React.JSX.Element;
export default DropdownMenuItem;
