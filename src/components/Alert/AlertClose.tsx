import React, { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";
import { SvgSupportedIconProps } from "../SvgIcon";
import { useCloseContent } from "../_internal/closeContent";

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
  const content = useCloseContent(children, icon, iconClassName);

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
