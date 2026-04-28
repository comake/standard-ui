import React, { PropsWithChildren, useMemo } from "react";
import { twMerge } from "tailwind-merge";
import SvgIcon, { SvgSupportedIconProps } from "../SvgIcon";

export interface AlertCloseProps extends PropsWithChildren {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  icon?: SvgSupportedIconProps["icon"];
  iconClassName?: string;
  ariaLabel?: string;
}

export function AlertClose({
  onClick,
  className,
  icon,
  iconClassName,
  ariaLabel = "Close",
  children,
}: AlertCloseProps) {
  const content = useMemo(() => {
    if (children) return children;
    return (
      <SvgIcon
        icon={icon ?? "close"}
        className={twMerge("icon", iconClassName)}
      />
    );
  }, [children, icon, iconClassName]);

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={twMerge(
        "alert-close inline-flex items-center justify-center cursor-pointer",
        className
      )}
    >
      {content}
    </button>
  );
}

export default AlertClose;
