import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import SvgIcon, {
  SvgExternalIconProps,
  SvgIconProps,
  SvgSupportedIconProps,
} from "../SvgIcon";
import { AlertVariants } from "./Alert";

export interface AlertIconProps {
  icon?:
    | SvgSupportedIconProps["icon"]
    | SvgExternalIconProps["ExternalIcon"];
  variant?: AlertVariants;
  className?: string;
}

const variantToDefaultIcon: Record<AlertVariants, SvgSupportedIconProps["icon"]> = {
  info: "info",
  success: "successCheck",
  warning: "error",
  error: "error",
};

export function AlertIcon({ icon, variant = "info", className }: AlertIconProps) {
  const iconProps = useMemo(() => {
    const resolved = icon ?? variantToDefaultIcon[variant];
    return (typeof resolved === "string"
      ? { icon: resolved }
      : { ExternalIcon: resolved }) as SvgIconProps;
  }, [icon, variant]);

  return (
    <SvgIcon {...iconProps} className={twMerge("alert-icon icon", className)} />
  );
}

export default AlertIcon;
