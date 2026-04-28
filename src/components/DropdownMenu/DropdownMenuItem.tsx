"use client";
import React, { PropsWithChildren, useMemo } from "react";
import * as RxDropdown from "@radix-ui/react-dropdown-menu";
import { twMerge } from "tailwind-merge";
import SvgIcon, {
  SvgExternalIconProps,
  SvgIconProps,
  SvgSupportedIconProps,
} from "../SvgIcon";

export type DropdownMenuItemColorVariant = "default" | "red" | "green";

export interface DropdownMenuItemProps extends PropsWithChildren {
  onSelect?: (e: Event) => void;
  disabled?: boolean;
  startIcon?:
    | SvgSupportedIconProps["icon"]
    | SvgExternalIconProps["ExternalIcon"];
  startIconClass?: string;
  endIcon?:
    | SvgSupportedIconProps["icon"]
    | SvgExternalIconProps["ExternalIcon"];
  endIconClass?: string;
  colorVariant?: DropdownMenuItemColorVariant;
  className?: string;
  textValue?: string;
}

const colorVariantClassMapping: Record<DropdownMenuItemColorVariant, string> = {
  default: "",
  red: "red",
  green: "green",
};

export function DropdownMenuItem({
  onSelect,
  disabled,
  startIcon,
  startIconClass,
  endIcon,
  endIconClass,
  colorVariant = "default",
  className,
  textValue,
  children,
}: DropdownMenuItemProps) {
  const startIconNode = useMemo(() => {
    if (!startIcon) return null;
    const props = (typeof startIcon === "string"
      ? { icon: startIcon }
      : { ExternalIcon: startIcon }) as SvgIconProps;
    return <SvgIcon {...props} className={twMerge("icon", startIconClass)} />;
  }, [startIcon, startIconClass]);

  const endIconNode = useMemo(() => {
    if (!endIcon) return null;
    const props = (typeof endIcon === "string"
      ? { icon: endIcon }
      : { ExternalIcon: endIcon }) as SvgIconProps;
    return <SvgIcon {...props} className={twMerge("icon", endIconClass)} />;
  }, [endIcon, endIconClass]);

  return (
    <RxDropdown.Item
      onSelect={onSelect}
      disabled={disabled}
      textValue={textValue}
      className={twMerge(
        "dropdown-menu-item flex items-center cursor-pointer outline-none",
        colorVariantClassMapping[colorVariant],
        className
      )}
    >
      {startIconNode}
      <span className="dropdown-menu-item-label flex-1">{children}</span>
      {endIconNode}
    </RxDropdown.Item>
  );
}

export default DropdownMenuItem;
