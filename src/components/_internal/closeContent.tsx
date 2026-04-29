import React, { ReactNode, useMemo } from "react";
import { twMerge } from "tailwind-merge";
import SvgIcon, { SvgSupportedIconProps } from "../SvgIcon";

export function useCloseContent(
  children: ReactNode,
  icon: SvgSupportedIconProps["icon"] | undefined,
  iconClassName: string | undefined
) {
  return useMemo(() => {
    if (children) return children;
    return (
      <SvgIcon
        icon={icon ?? "close"}
        className={twMerge("icon", iconClassName)}
      />
    );
  }, [children, icon, iconClassName]);
}
